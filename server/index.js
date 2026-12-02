import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import multer from 'multer';
import path from 'path';
import mammoth from 'mammoth';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';
import { GoogleGenAI } from '@google/genai';
import {
  analyzeResumeAgainstJD,
  buildImprovementPrompt,
  buildGroundedFallbackImprovements,
  normalizeText
} from '../src/services/atsCore.js';

const app = express();
const PORT = process.env.PORT || 5000;
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

app.use(cors());
app.use(express.json({ limit: '2mb' }));

// Memory-only storage: uploaded resumes are never written to disk or persisted permanently
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_SIZE_BYTES }
});

const ALLOWED_EXTENSIONS = new Set(['.pdf', '.docx']);
const ALLOWED_MIMES = new Set([
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/octet-stream' // Some browsers send generic MIME for .docx
]);

function validateFileBuffer(file) {
  if (!file) {
    return 'No resume file was uploaded.';
  }
  const ext = path.extname(file.originalname || '').toLowerCase();
  if (!ALLOWED_EXTENSIONS.has(ext)) {
    return 'Unsupported file format. Please upload a PDF (.pdf) or Word (.docx) resume.';
  }
  if (file.mimetype && !ALLOWED_MIMES.has(file.mimetype)) {
    return 'Invalid file MIME type. Only PDF and DOCX files are supported.';
  }
  if (!file.buffer || file.buffer.length < 8) {
    return 'The uploaded file appears to be empty or corrupted.';
  }

  // Magic-byte verification
  if (ext === '.pdf') {
    const header = file.buffer.subarray(0, 5).toString('ascii');
    if (header !== '%PDF-') {
      return 'Invalid PDF file signature. Please upload a valid PDF resume.';
    }
  } else if (ext === '.docx') {
    const isZip = file.buffer[0] === 0x50 && file.buffer[1] === 0x4b;
    if (!isZip) {
      return 'Invalid DOCX file signature. Please upload a valid .docx document (legacy .doc binary files are not supported).';
    }
  }
  return null;
}

async function extractPdfText(buffer) {
  const uint8 = new Uint8Array(buffer);
  const loadingTask = pdfjsLib.getDocument({
    data: uint8,
    useSystemFonts: true,
    disableWorker: true
  });
  const pdfDoc = await loadingTask.promise;
  const pageTexts = [];

  for (let i = 1; i <= pdfDoc.numPages; i++) {
    const page = await pdfDoc.getPage(i);
    const content = await page.getTextContent();
    let pageStr = '';
    let lastY = null;
    for (const item of content.items) {
      const str = item.str || '';
      if (!str) continue;
      const y = item.transform?.[5];
      if (lastY !== null && y !== undefined && Math.abs(y - lastY) > 3) {
        pageStr += '\n';
      } else if (pageStr && !pageStr.endsWith('\n') && !pageStr.endsWith(' ')) {
        pageStr += ' ';
      }
      pageStr += str;
      if (item.hasEOL) pageStr += '\n';
      if (y !== undefined) lastY = y;
    }
    pageTexts.push(pageStr.trim());
  }

  return {
    text: pageTexts.join('\n').trim(),
    pageCount: pdfDoc.numPages
  };
}

async function extractDocxText(buffer) {
  const result = await mammoth.extractRawText({ buffer });
  return {
    text: (result.value || '').trim(),
    pageCount: null
  };
}

app.get('/api/health', (_req, res) => {
  const hasServerApiKey = Boolean(process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY);
  res.json({ ok: true, mode: 'backend', hasServerApiKey });
});

app.post('/api/ats/extract', (req, res) => {
  upload.single('resume')(req, res, async (uploadErr) => {
    if (uploadErr) {
      if (uploadErr.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({
          error: 'File size exceeds the 5 MB limit. Please upload a smaller PDF or DOCX resume.'
        });
      }
      return res.status(400).json({ error: uploadErr.message || 'File upload failed.' });
    }

    const validationError = validateFileBuffer(req.file);
    if (validationError) {
      return res.status(400).json({ error: validationError });
    }

    const ext = path.extname(req.file.originalname || '').toLowerCase();

    try {
      const extracted = ext === '.pdf'
        ? await extractPdfText(req.file.buffer)
        : await extractDocxText(req.file.buffer);

      const cleanText = normalizeText(extracted.text);
      const alphaCount = (cleanText.match(/[a-zA-Z0-9]/g) || []).length;

      if (alphaCount < 40) {
        return res.status(422).json({
          error: ext === '.pdf'
            ? 'No selectable text was found in this PDF. It appears to be a scanned or image-only PDF. Please upload a text-based PDF or DOCX file.'
            : 'Very little readable text could be extracted from this DOCX file. Please check the document and try again.'
        });
      }

      return res.json({
        fileName: path.basename(req.file.originalname),
        fileType: ext.replace('.', '').toUpperCase(),
        wordCount: cleanText.split(' ').length,
        pageCount: extracted.pageCount,
        text: extracted.text
      });
    } catch (err) {
      console.error('Resume extraction error:', err.message);
      return res.status(422).json({
        error: 'Unable to parse this document. It may be password-protected, corrupted, or in an unsupported format.'
      });
    }
  });
});

app.post('/api/ats/analyze', (req, res) => {
  try {
    const { resumeText, jobRole, jobDescription } = req.body || {};
    const report = analyzeResumeAgainstJD({ resumeText, jobRole, jobDescription });
    return res.json({ report, source: 'backend' });
  } catch (err) {
    return res.status(400).json({ error: err.message || 'Unable to analyze resume.' });
  }
});

app.post('/api/ats/improve', async (req, res) => {
  try {
    const { resumeText, jobRole, jobDescription, analysis } = req.body || {};
    if (!resumeText || !jobDescription) {
      return res.status(400).json({ error: 'Resume text and job description are required.' });
    }

    const apiKey = (process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY || '').trim();
    if (apiKey && apiKey !== 'your_gemini_api_key_here') {
      try {
        const ai = new GoogleGenAI({ apiKey });
        const prompt = buildImprovementPrompt({ resumeText, jobRole, jobDescription, analysis });
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: prompt,
          config: { responseMimeType: 'application/json' }
        });
        const rawText = (response.text || '').replace(/```json/g, '').replace(/```/g, '').trim();
        const parsed = JSON.parse(rawText);
        return res.json({ source: 'gemini-backend', improvements: parsed });
      } catch (aiErr) {
        console.warn('Server Gemini AI call failed, using grounded fallback:', aiErr.message);
      }
    }

    const fallback = buildGroundedFallbackImprovements({ resumeText, jobRole, analysis });
    return res.json({ source: 'local-backend', improvements: fallback });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Failed to generate improvement suggestions.' });
  }
});

app.listen(PORT, () => {
  console.log(`ATS Analyzer backend running on http://localhost:${PORT}`);
});

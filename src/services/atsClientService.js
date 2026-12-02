import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import mammoth from 'mammoth/mammoth.browser';
import { GoogleGenAI } from '@google/genai';
import { getGeminiApiKey } from './aiService';
import {
  analyzeResumeAgainstJD,
  buildImprovementPrompt,
  buildGroundedFallbackImprovements,
  normalizeText
} from './atsCore';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

/**
 * Validates file extension and size before sending to backend or parsing in browser.
 */
export function validateResumeFileClient(file) {
  if (!file) {
    return 'Please select a PDF or DOCX resume file.';
  }
  const lowerName = (file.name || '').toLowerCase();
  if (!lowerName.endsWith('.pdf') && !lowerName.endsWith('.docx')) {
    return 'Unsupported file format. Please upload a PDF (.pdf) or Word (.docx) resume.';
  }
  if (file.size === 0) {
    return 'The uploaded file is empty.';
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return 'File size exceeds the 5 MB limit. Please upload a smaller file.';
  }
  return null;
}

async function isBackendReachable() {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1200);
    const res = await fetch('/api/health', { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) return { reachable: false, hasServerApiKey: false };
    const data = await res.json();
    return { reachable: Boolean(data?.ok), hasServerApiKey: Boolean(data?.hasServerApiKey) };
  } catch {
    return { reachable: false, hasServerApiKey: false };
  }
}

async function extractTextInBrowser(file) {
  const lowerName = (file.name || '').toLowerCase();
  const arrayBuffer = await file.arrayBuffer();
  const bytes = new Uint8Array(arrayBuffer);

  if (lowerName.endsWith('.pdf')) {
    const sig = String.fromCharCode(...bytes.subarray(0, 5));
    if (sig !== '%PDF-') {
      throw new Error('Invalid PDF file signature. Please upload a valid PDF resume.');
    }

    let pdfDoc;
    try {
      pdfDoc = await pdfjsLib.getDocument({ data: bytes }).promise;
    } catch {
      throw new Error('Unable to read this PDF. It may be corrupted or password-protected.');
    }

    const pages = [];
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
      pages.push(pageStr.trim());
    }

    const fullText = pages.join('\n').trim();
    const clean = normalizeText(fullText);
    const alphaCount = (clean.match(/[a-zA-Z0-9]/g) || []).length;
    if (alphaCount < 40) {
      throw new Error('No selectable text was found in this PDF. It appears to be a scanned or image-only PDF. Please upload a text-based PDF or DOCX file.');
    }

    return {
      fileName: file.name,
      fileType: 'PDF',
      wordCount: clean.split(' ').length,
      pageCount: pdfDoc.numPages,
      text: fullText,
      mode: 'client-browser'
    };
  }

  // DOCX
  if (bytes.length < 4 || bytes[0] !== 0x50 || bytes[1] !== 0x4b) {
    throw new Error('Invalid DOCX file signature. Please upload a valid .docx document.');
  }

  const result = await mammoth.extractRawText({ arrayBuffer });
  const fullText = (result.value || '').trim();
  const clean = normalizeText(fullText);
  const alphaCount = (clean.match(/[a-zA-Z0-9]/g) || []).length;
  if (alphaCount < 40) {
    throw new Error('Very little readable text could be extracted from this DOCX file. Please verify the document.');
  }

  return {
    fileName: file.name,
    fileType: 'DOCX',
    wordCount: clean.split(' ').length,
    pageCount: null,
    text: fullText,
    mode: 'client-browser'
  };
}

/**
 * Extracts text from uploaded PDF/DOCX using Backend (Option A) with Browser Fallback (Option B).
 */
export async function extractResumeTextHybrid(file) {
  const validationError = validateResumeFileClient(file);
  if (validationError) {
    throw new Error(validationError);
  }

  const health = await isBackendReachable();
  if (health.reachable) {
    const formData = new FormData();
    formData.append('resume', file);

    const res = await fetch('/api/ats/extract', {
      method: 'POST',
      body: formData
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || 'Failed to extract text from resume.');
    }
    return { ...data, mode: 'backend' };
  }

  return extractTextInBrowser(file);
}

/**
 * Analyzes resume text vs Job Description using Backend (Option A) or Shared Client Engine (Option B).
 */
export async function analyzeResumeHybrid({ resumeText, jobRole, jobDescription }) {
  const health = await isBackendReachable();
  if (health.reachable) {
    const res = await fetch('/api/ats/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ resumeText, jobRole, jobDescription })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || 'ATS analysis failed.');
    }
    return { report: data.report, mode: 'backend' };
  }

  const report = analyzeResumeAgainstJD({ resumeText, jobRole, jobDescription });
  return { report, mode: 'client-browser' };
}

/**
 * Generates grounded AI resume improvements via Backend (Option A) or Client Gemini/Fallback (Option B).
 */
export async function generateImprovementsHybrid({ resumeText, jobRole, jobDescription, analysis }) {
  const health = await isBackendReachable();
  if (health.reachable) {
    const res = await fetch('/api/ats/improve', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ resumeText, jobRole, jobDescription, analysis })
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.improvements) {
      // If backend had no server key, check if user configured a client key in Settings/env
      if (data.source === 'gemini-backend') {
        return data;
      }
      const clientKey = getGeminiApiKey();
      if (!clientKey || clientKey === 'your_gemini_api_key_here') {
        return data;
      }
    }
  }

  // Option B: Client Gemini API if configured, else grounded local engine
  const apiKey = getGeminiApiKey();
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
      return { source: 'gemini-client', improvements: parsed };
    } catch (err) {
      console.warn('Client Gemini improvement failed, using grounded local engine:', err);
    }
  }

  const fallback = buildGroundedFallbackImprovements({ resumeText, jobRole, analysis });
  return { source: 'local-client', improvements: fallback };
}

export async function getAnalyzerCapabilities() {
  const health = await isBackendReachable();
  const hasClientKey = Boolean(getGeminiApiKey() && getGeminiApiKey() !== 'your_gemini_api_key_here');
  return {
    backendOnline: health.reachable,
    hasServerApiKey: health.hasServerApiKey,
    hasClientApiKey: hasClientKey
  };
}

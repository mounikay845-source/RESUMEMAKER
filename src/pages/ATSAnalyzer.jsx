import React, { useState, useEffect, useRef } from 'react';
import {
  Upload, FileText, Sparkles, CheckCircle2, AlertTriangle, XCircle,
  Download, Trash2, Shield, Briefcase, GraduationCap, Target,
  Wand2, Check, X, RefreshCw, Info, Copy, ArrowRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import {
  extractResumeTextHybrid,
  analyzeResumeHybrid,
  generateImprovementsHybrid,
  getAnalyzerCapabilities
} from '../services/atsClientService';
import { downloadATSReportPDF } from '../services/atsReportPdf';
import './ATSAnalyzer.css';

const QUICK_ROLES = [
  'Software Engineer',
  'Full Stack Developer',
  'Frontend Developer',
  'Backend Engineer',
  'AI / ML Engineer',
  'Data Analyst'
];

export default function ATSAnalyzer() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [capabilities, setCapabilities] = useState({ backendOnline: false, hasServerApiKey: false, hasClientApiKey: false });
  const [dragActive, setDragActive] = useState(false);

  // Resume Upload & Ephemeral Extraction State (not stored permanently)
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [uploadedFileMeta, setUploadedFileMeta] = useState(null);
  const [resumeText, setResumeText] = useState('');
  const [isExtracting, setIsExtracting] = useState(false);

  // Job Target Inputs
  const [jobRole, setJobRole] = useState('');
  const [jobDescription, setJobDescription] = useState('');

  // Analysis & AI State
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisMode, setAnalysisMode] = useState('');
  const [report, setReport] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [improvements, setImprovements] = useState(null);
  const [improvementSource, setImprovementSource] = useState('');
  const [reviewMap, setReviewMap] = useState({}); // key -> 'accepted' | 'rejected'
  const [toastMsg, setToastMsg] = useState('');

  useEffect(() => {
    getAnalyzerCapabilities().then(setCapabilities).catch(() => {});
  }, []);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  const handleFileProcess = async (file) => {
    if (!file) return;
    setErrorMsg('');
    setIsExtracting(true);
    setReport(null);
    setImprovements(null);
    setReviewMap({});

    try {
      const extracted = await extractResumeTextHybrid(file);
      setUploadedFileName(extracted.fileName);
      setUploadedFileMeta({
        fileType: extracted.fileType,
        wordCount: extracted.wordCount,
        pageCount: extracted.pageCount,
        mode: extracted.mode
      });
      setResumeText(extracted.text);
    } catch (err) {
      setUploadedFileName('');
      setUploadedFileMeta(null);
      setResumeText('');
      setErrorMsg(err.message || 'Could not extract text from the uploaded resume.');
    } finally {
      setIsExtracting(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleClearFile = () => {
    setUploadedFileName('');
    setUploadedFileMeta(null);
    setResumeText('');
    setReport(null);
    setImprovements(null);
    setReviewMap({});
    setErrorMsg('');
  };

  const handleAnalyzeResume = async () => {
    setErrorMsg('');

    if (!resumeText) {
      setErrorMsg('Please upload a PDF or DOCX resume first.');
      return;
    }
    if (!jobDescription.trim() || jobDescription.trim().length < 20) {
      setErrorMsg('Please paste the target job description (at least 20 characters) to run a real ATS comparison.');
      return;
    }

    setIsAnalyzing(true);
    setImprovements(null);
    setReviewMap({});

    try {
      const { report: resultReport, mode } = await analyzeResumeHybrid({
        resumeText,
        jobRole: jobRole.trim(),
        jobDescription
      });
      setReport(resultReport);
      setAnalysisMode(mode);
    } catch (err) {
      setErrorMsg(err.message || 'Failed to analyze resume against the job description.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleGenerateImprovements = async () => {
    if (!report || !resumeText) return;
    setErrorMsg('');
    setIsGeneratingAI(true);

    try {
      const res = await generateImprovementsHybrid({
        resumeText,
        jobRole: jobRole.trim(),
        jobDescription,
        analysis: report
      });
      setImprovements(res.improvements);
      setImprovementSource(res.source);
      setReviewMap({});
    } catch (err) {
      setErrorMsg(err.message || 'Unable to generate AI suggestions right now.');
    } finally {
      setIsGeneratingAI(false);
    }
  };

  const setSuggestionStatus = (key, status) => {
    setReviewMap((prev) => ({
      ...prev,
      [key]: prev[key] === status ? undefined : status
    }));
  };

  const handleCopyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast('Copied suggestion to clipboard!');
    } catch {
      showToast('Copy failed — please select and copy manually.');
    }
  };

  const handleApplyAcceptedToBuilder = () => {
    const acceptedSummary = reviewMap['summary'] === 'accepted' ? improvements?.summarySuggestion?.improved : null;
    const acceptedBullets = (improvements?.bulletImprovements || [])
      .filter((_, idx) => reviewMap[`bullet-${idx}`] === 'accepted')
      .map((b) => b.improved);

    if (!acceptedSummary && acceptedBullets.length === 0) {
      showToast('Accept at least one summary or bullet improvement first.');
      return;
    }

    try {
      const existingRaw = localStorage.getItem('userResumeData');
      const existing = existingRaw ? JSON.parse(existingRaw) : {};
      const updated = {
        ...existing,
        ...(acceptedSummary ? { summary: acceptedSummary } : {}),
      };
      if (acceptedBullets.length > 0) {
        const currentExp = Array.isArray(existing.experience) && existing.experience.length > 0
          ? [...existing.experience]
          : [{ id: 1, role: jobRole || 'Candidate Role', company: '', duration: '', details: [] }];
        currentExp[0] = {
          ...currentExp[0],
          details: acceptedBullets
        };
        updated.experience = currentExp;
      }
      localStorage.setItem('userResumeData', JSON.stringify(updated));
      localStorage.setItem('aiGeneratedResume', JSON.stringify(updated));
      localStorage.setItem('hasNewAIResume', 'true');
      showToast('Accepted improvements saved to your Resume Builder!');
    } catch {
      setErrorMsg('Unable to update Resume Builder data.');
    }
  };

  const handleDownloadPDF = () => {
    if (!report) return;
    const acceptedBooleanMap = {};
    for (const [k, v] of Object.entries(reviewMap)) {
      if (v === 'accepted') acceptedBooleanMap[k] = true;
    }
    downloadATSReportPDF({
      report,
      fileName: uploadedFileName,
      improvements,
      acceptedMap: acceptedBooleanMap
    });
    showToast('ATS Analysis PDF report downloaded!');
  };

  const getScoreColor = (score) => {
    if (score >= 80) return '#10b981';
    if (score >= 60) return '#f59e0b';
    return '#ef4444';
  };

  const getScoreLabel = (score) => {
    if (score >= 80) return 'Strong Match';
    if (score >= 60) return 'Moderate Match';
    return 'Needs Work';
  };

  const acceptedCount = Object.values(reviewMap).filter((v) => v === 'accepted').length;

  return (
    <main className="ats-analyzer-page">
      <Header />

      <div className="ats-analyzer-container">
        {/* Top Banner */}
        <section className="ats-hero-card glass-card glow-card-orange">
          <div>
            <div className="ats-hero-badge">
              <Sparkles size={14} />
              <span>AI-Powered ATS Resume Analyzer</span>
            </div>
            <h1 className="ats-hero-title">Resume &amp; Job Description Compatibility Scanner</h1>
            <p className="ats-hero-subtitle">
              Upload your PDF or DOCX resume, paste any job description, and get a real weighted ATS score, skill gap breakdown, grounded AI rewrite suggestions, and a downloadable PDF report.
            </p>
          </div>

          <div className={`ats-mode-pill ${capabilities.backendOnline ? '' : 'client-mode'}`}>
            <Shield size={15} />
            <span>
              {capabilities.backendOnline
                ? 'Backend API Connected (Keys Secured)'
                : 'Client Browser Engine Active'}
            </span>
          </div>
        </section>

        {/* Error Alert */}
        {errorMsg && (
          <div className="ats-error-banner" role="alert">
            <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: '1px' }} />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Input Section: Single-Column Stacked (Upload Resume -> Target Job Role & Description -> Analyze Button) */}
        <section className="ats-vertical-stack">
          {/* Full-width Card 1: Upload Resume */}
          <div className="ats-panel-card glass-card">
            <h2 className="ats-panel-heading">
              <span className="ats-section-num">1</span>
              <Upload size={19} className="orange-text" />
              <span>Upload Resume (PDF / DOCX)</span>
            </h2>

            <div
              className={`ats-upload-zone ${dragActive ? 'drag-active' : ''}`}
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
              onDragLeave={() => setDragActive(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragActive(false);
                const droppedFile = e.dataTransfer?.files?.[0];
                if (droppedFile) handleFileProcess(droppedFile);
              }}
            >
              <div className="ats-upload-icon-circle">
                {isExtracting ? <RefreshCw size={22} className="spin-animation" /> : <FileText size={22} />}
              </div>
              <div className="ats-upload-title">
                {isExtracting ? 'Extracting text from resume...' : 'Click to Upload or Drag & Drop Resume'}
              </div>
              <div className="ats-upload-hint">
                Supports text-based PDF (.pdf) &amp; Word (.docx) up to 5 MB
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                style={{ display: 'none' }}
                onChange={(e) => {
                  const selected = e.target.files?.[0];
                  if (selected) handleFileProcess(selected);
                }}
              />
            </div>

            {uploadedFileName && uploadedFileMeta && (
              <div className="ats-file-chip">
                <div className="ats-file-meta">
                  <CheckCircle2 size={18} style={{ color: '#10b981', flexShrink: 0 }} />
                  <div style={{ minWidth: 0 }}>
                    <div className="ats-file-name" title={uploadedFileName}>{uploadedFileName}</div>
                    <div className="ats-file-stats">
                      {uploadedFileMeta.fileType}
                      {uploadedFileMeta.pageCount ? ` • ${uploadedFileMeta.pageCount} page(s)` : ''}
                      {` • ${uploadedFileMeta.wordCount} words extracted`}
                    </div>
                  </div>
                </div>
                <button type="button" className="ats-clear-btn" onClick={handleClearFile}>
                  <Trash2 size={13} /> Remove
                </button>
              </div>
            )}

            <div className="ats-privacy-note">
              <Shield size={15} style={{ flexShrink: 0, marginTop: '2px', color: '#10b981' }} />
              <span>
                <strong>Privacy First:</strong> Your uploaded resume is processed strictly in memory for this analysis and is never stored permanently without your explicit permission.
              </span>
            </div>
          </div>

          {/* Full-width Card 2: Target Job Role & Description */}
          <div className="ats-panel-card glass-card">
            <h2 className="ats-panel-heading">
              <span className="ats-section-num">2</span>
              <Briefcase size={19} className="orange-text" />
              <span>Target Job Role &amp; Description</span>
            </h2>

            <div>
              <label className="ats-field-label" htmlFor="ats-job-role">Job Role</label>
              <input
                id="ats-job-role"
                type="text"
                className="ats-input"
                placeholder="e.g. Full Stack Developer, Software Engineer, Data Analyst..."
                value={jobRole}
                onChange={(e) => setJobRole(e.target.value)}
              />
              <div className="ats-quick-roles">
                {QUICK_ROLES.map((r) => (
                  <button
                    key={r}
                    type="button"
                    className={`ats-quick-role-btn ${jobRole === r ? 'active' : ''}`}
                    onClick={() => setJobRole(r)}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="ats-field-label" htmlFor="ats-job-desc">
                Job Description <span style={{ color: '#ef4444' }}>*</span>
              </label>
              <textarea
                id="ats-job-desc"
                className="ats-textarea"
                placeholder="Paste the full job description here (responsibilities, required skills, education, and experience)..."
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
              />
            </div>
          </div>

          {/* Full-width Analyze Resume Action Below Sections */}
          <div className="ats-analyze-action-bar glass-card">
            <button
              type="button"
              className="btn-orange-gradient ats-analyze-btn"
              onClick={handleAnalyzeResume}
              disabled={isAnalyzing || isExtracting}
            >
              {isAnalyzing ? (
                <>
                  <RefreshCw size={18} className="spin-animation" />
                  <span>Analyzing Resume Compatibility...</span>
                </>
              ) : (
                <>
                  <Target size={18} />
                  <span>Analyze Resume</span>
                </>
              )}
            </button>
          </div>
        </section>

        {/* Analysis Results Section (1 -> 9 Vertical Single-Column Report) */}
        {report && (
          <section className="ats-vertical-stack">
            {/* 1. Overall ATS Score */}
            <div className="ats-score-card glass-card glow-card-orange">
              <h3 className="ats-panel-heading" style={{ justifyContent: 'center' }}>
                <span className="ats-section-num">1</span>
                <span>Overall ATS Score</span>
              </h3>

              <div className="ats-circle-wrap">
                <svg className="ats-circle-svg" viewBox="0 0 120 120">
                  <circle className="ats-circle-bg" cx="60" cy="60" r="52" />
                  <circle
                    className="ats-circle-progress"
                    cx="60"
                    cy="60"
                    r="52"
                    style={{
                      strokeDasharray: 2 * Math.PI * 52,
                      strokeDashoffset: 2 * Math.PI * 52 * (1 - report.overallScore / 100),
                      stroke: getScoreColor(report.overallScore)
                    }}
                  />
                </svg>
                <div className="ats-circle-center">
                  <span className="ats-circle-value">{report.overallScore}</span>
                  <span className="ats-circle-sub" style={{ color: getScoreColor(report.overallScore) }}>
                    / 100 • {getScoreLabel(report.overallScore)}
                  </span>
                </div>
              </div>

              <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                Role: <strong style={{ color: 'var(--text-primary)' }}>{report.jobRole}</strong>
                {analysisMode ? ` • Analyzed via ${analysisMode === 'backend' ? 'Backend API' : 'Client Engine'}` : ''}
              </div>

              <div className="ats-disclaimer-box" style={{ maxWidth: '720px' }}>
                <Info size={13} style={{ display: 'inline', marginRight: '5px', verticalAlign: 'text-bottom', color: '#d97706' }} />
                {report.scoreDisclaimer}
              </div>
            </div>

            {/* 2. Weighted Compatibility Breakdown */}
            <div className="ats-breakdown-card glass-card">
              <div className="ats-breakdown-header">
                <h3 className="ats-panel-heading">
                  <span className="ats-section-num">2</span>
                  <Target size={19} className="orange-text" />
                  <span>Weighted Compatibility Breakdown</span>
                </h3>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: '600' }}>
                  Total Weight: 100%
                </span>
              </div>

              {(report.breakdown || []).map((item) => {
                const barColor = item.scorePct >= 75 ? '#10b981' : item.scorePct >= 50 ? '#f59e0b' : '#ef4444';
                return (
                  <div key={item.key} className="ats-breakdown-row">
                    <div className="ats-breakdown-meta">
                      <span>{item.label} <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>({item.weight}% weight)</span></span>
                      <span style={{ color: barColor }}>
                        {item.scorePct}% ({item.weightedPoints} / {item.weight} pts)
                      </span>
                    </div>
                    <div className="ats-breakdown-track">
                      <div
                        className="ats-breakdown-fill"
                        style={{ width: `${item.scorePct}%`, backgroundColor: barColor }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 3. Extracted Job Description Requirements */}
            <div className="ats-detail-card glass-card">
              <h3 className="ats-panel-heading">
                <span className="ats-section-num">3</span>
                <Briefcase size={18} className="orange-text" />
                <span>Extracted Job Description Requirements</span>
              </h3>

              <div className="ats-jd-req-list">
                <div className="ats-jd-req-row">
                  <strong style={{ color: 'var(--text-primary)' }}>Required Technical Skills:</strong>{' '}
                  {report.jdSummary.technicalSkills.length > 0 ? report.jdSummary.technicalSkills.join(', ') : 'General role keywords'}
                </div>
                <div className="ats-jd-req-row">
                  <strong style={{ color: 'var(--text-primary)' }}>Required Soft Skills:</strong>{' '}
                  {report.jdSummary.softSkills.length > 0 ? report.jdSummary.softSkills.join(', ') : 'None explicitly listed'}
                </div>
                <div className="ats-jd-req-row">
                  <strong style={{ color: 'var(--text-primary)' }}>Educational Qualifications:</strong>{' '}
                  {report.jdSummary.educationRequirements.length > 0 ? report.jdSummary.educationRequirements.join(', ') : 'Not specified'}
                </div>
                <div className="ats-jd-req-row">
                  <strong style={{ color: 'var(--text-primary)' }}>Experience Requirements:</strong>{' '}
                  {report.jdSummary.experienceRequirements.length > 0 ? report.jdSummary.experienceRequirements.join(' • ') : 'Not specified'}
                </div>
                <div className="ats-jd-req-row">
                  <strong style={{ color: 'var(--text-primary)' }}>Important Keywords:</strong>{' '}
                  {report.jdSummary.importantKeywords.length > 0 ? report.jdSummary.importantKeywords.join(', ') : 'None extracted'}
                </div>
              </div>
            </div>

            {/* 4. Keyword Matching */}
            <div className="ats-detail-card glass-card">
              <h3 className="ats-panel-heading">
                <span className="ats-section-num">4</span>
                <CheckCircle2 size={18} style={{ color: '#10b981' }} />
                <span>Keyword Matching</span>
              </h3>

              <div>
                <div style={{ fontSize: '0.82rem', fontWeight: '700', color: '#10b981', marginBottom: '6px' }}>
                  Matched Keywords ({report.matchedKeywords.length})
                </div>
                <div className="ats-tag-list">
                  {report.matchedKeywords.length > 0 ? (
                    report.matchedKeywords.map((kw, i) => (
                      <span key={i} className="ats-tag ats-tag-green"><Check size={12} /> {kw}</span>
                    ))
                  ) : (
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>No direct keyword matches found.</span>
                  )}
                </div>
              </div>

              <div>
                <div style={{ fontSize: '0.82rem', fontWeight: '700', color: '#ef4444', marginBottom: '6px' }}>
                  Missing Keywords ({report.missingKeywords.length})
                </div>
                <div className="ats-tag-list">
                  {report.missingKeywords.length > 0 ? (
                    report.missingKeywords.map((kw, i) => (
                      <span key={i} className="ats-tag ats-tag-red"><X size={12} /> {kw}</span>
                    ))
                  ) : (
                    <span className="ats-tag ats-tag-green">All key JD terms covered!</span>
                  )}
                </div>
              </div>
            </div>

            {/* 5. Skills Compatibility */}
            <div className="ats-detail-card glass-card">
              <h3 className="ats-panel-heading">
                <span className="ats-section-num">5</span>
                <Sparkles size={18} className="orange-text" />
                <span>Skills Compatibility</span>
              </h3>

              <div>
                <div style={{ fontSize: '0.82rem', fontWeight: '700', color: '#10b981', marginBottom: '6px' }}>
                  Matched Technical &amp; Soft Skills ({report.matchedTechnicalSkills.length + report.matchedSoftSkills.length})
                </div>
                <div className="ats-tag-list">
                  {[...report.matchedTechnicalSkills, ...report.matchedSoftSkills].length > 0 ? (
                    [...report.matchedTechnicalSkills, ...report.matchedSoftSkills].map((sk, i) => (
                      <span key={i} className="ats-tag ats-tag-green"><Check size={12} /> {sk}</span>
                    ))
                  ) : (
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>No matching JD skills detected in resume.</span>
                  )}
                </div>
              </div>

              <div>
                <div style={{ fontSize: '0.82rem', fontWeight: '700', color: '#ef4444', marginBottom: '6px' }}>
                  Missing Skills ({report.missingTechnicalSkills.length + report.missingSoftSkills.length})
                </div>
                <div className="ats-tag-list">
                  {report.missingTechnicalSkills.map((sk, i) => (
                    <span key={`t-${i}`} className="ats-tag ats-tag-red"><X size={12} /> {sk}</span>
                  ))}
                  {report.missingSoftSkills.map((sk, i) => (
                    <span key={`s-${i}`} className="ats-tag ats-tag-orange"><AlertTriangle size={12} /> {sk}</span>
                  ))}
                  {report.missingTechnicalSkills.length === 0 && report.missingSoftSkills.length === 0 && (
                    <span className="ats-tag ats-tag-green">All extracted JD skills matched!</span>
                  )}
                </div>
              </div>
            </div>

            {/* 6. Education & Experience Compatibility */}
            <div className="ats-detail-card glass-card">
              <h3 className="ats-panel-heading">
                <span className="ats-section-num">6</span>
                <GraduationCap size={18} className="orange-text" />
                <span>Education &amp; Experience Compatibility</span>
              </h3>

              <div className={`ats-status-box ats-status-${report.educationCompatibility.status}`}>
                {report.educationCompatibility.status === 'matched' && <CheckCircle2 size={17} style={{ flexShrink: 0, marginTop: '2px' }} />}
                {report.educationCompatibility.status === 'warning' && <AlertTriangle size={17} style={{ flexShrink: 0, marginTop: '2px' }} />}
                {report.educationCompatibility.status === 'missing' && <XCircle size={17} style={{ flexShrink: 0, marginTop: '2px' }} />}
                <div>
                  <strong>Education ({report.educationCompatibility.scorePct}%):</strong> {report.educationCompatibility.detail}
                </div>
              </div>

              <div className={`ats-status-box ats-status-${report.experienceCompatibility.status}`}>
                {report.experienceCompatibility.status === 'matched' && <CheckCircle2 size={17} style={{ flexShrink: 0, marginTop: '2px' }} />}
                {report.experienceCompatibility.status === 'warning' && <AlertTriangle size={17} style={{ flexShrink: 0, marginTop: '2px' }} />}
                {report.experienceCompatibility.status === 'missing' && <XCircle size={17} style={{ flexShrink: 0, marginTop: '2px' }} />}
                <div>
                  <strong>Experience &amp; Projects ({report.experienceCompatibility.scorePct}%):</strong> {report.experienceCompatibility.detail}
                </div>
              </div>
            </div>

            {/* 7. Formatting & Improvement Suggestions */}
            <div className="ats-detail-card glass-card">
              <h3 className="ats-panel-heading">
                <span className="ats-section-num">7</span>
                <AlertTriangle size={18} style={{ color: '#f59e0b' }} />
                <span>Formatting &amp; Improvement Suggestions</span>
              </h3>

              {report.formattingIssues.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {report.formattingIssues.map((issue, idx) => (
                    <div key={idx} className="ats-status-box ats-status-warning">
                      <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>{issue}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="ats-status-box ats-status-matched">
                  <CheckCircle2 size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>Resume structure, contact fields, sections, and word count look ATS-readable.</span>
                </div>
              )}

              <div>
                <div style={{ fontSize: '0.84rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '6px' }}>
                  Priority Recommendations:
                </div>
                <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.84rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                  {report.suggestions.map((sug, idx) => (
                    <li key={idx}>{sug}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 8. AI Resume Improvements */}
            <div className="ats-ai-card glass-card glow-card-orange">
              <div className="ats-ai-header">
                <div>
                  <h3 className="ats-panel-heading">
                    <span className="ats-section-num">8</span>
                    <Wand2 size={19} className="orange-text" />
                    <span>AI Resume Improvements (Grounded &amp; Truthful)</span>
                  </h3>
                  <p style={{ margin: '4px 0 0', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    Strengthens your existing summary, bullet points, and projects without inventing experience, skills, or certifications.
                  </p>
                </div>

                <button
                  type="button"
                  className="btn-orange-gradient"
                  onClick={handleGenerateImprovements}
                  disabled={isGeneratingAI}
                  style={{ padding: '10px 18px', borderRadius: '10px', fontWeight: '700', fontSize: '0.88rem', display: 'inline-flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
                >
                  {isGeneratingAI ? (
                    <>
                      <RefreshCw size={16} className="spin-animation" />
                      <span>Generating Suggestions...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles size={16} />
                      <span>{improvements ? 'Regenerate AI Suggestions' : 'Generate AI Improvements'}</span>
                    </>
                  )}
                </button>
              </div>

              {improvements && (
                <>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Source:{' '}
                    <strong>
                      {improvementSource === 'gemini-backend' && 'Google Gemini (Server-Side)'}
                      {improvementSource === 'gemini-client' && 'Google Gemini (Client-Side)'}
                      {(improvementSource === 'local-backend' || improvementSource === 'local-client') && 'Grounded Local Improvement Engine (Configure GEMINI_API_KEY in .env for Gemini AI)'}
                    </strong>
                    {acceptedCount > 0 ? ` • ${acceptedCount} suggestion(s) accepted` : ''}
                  </div>

                  {/* Summary Suggestion */}
                  {improvements.summarySuggestion && (
                    <div className={`ats-suggestion-item ${reviewMap['summary'] || ''}`}>
                      <div style={{ fontWeight: '700', fontSize: '0.92rem', color: 'var(--text-primary)' }}>
                        Professional Summary Upgrade
                      </div>
                      {improvements.summarySuggestion.current && (
                        <div className="ats-diff-box ats-diff-old">
                          <strong>Current:</strong> {improvements.summarySuggestion.current}
                        </div>
                      )}
                      <div className="ats-diff-box ats-diff-new">
                        <strong>Suggested:</strong> {improvements.summarySuggestion.improved}
                      </div>
                      <div className="ats-review-actions">
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                          {improvements.summarySuggestion.reason}
                        </span>
                        <div className="ats-btn-group">
                          <button
                            type="button"
                            className="ats-accept-btn"
                            onClick={() => handleCopyText(improvements.summarySuggestion.improved)}
                          >
                            <Copy size={13} /> Copy
                          </button>
                          <button
                            type="button"
                            className={`ats-accept-btn ${reviewMap['summary'] === 'accepted' ? 'active' : ''}`}
                            onClick={() => setSuggestionStatus('summary', 'accepted')}
                          >
                            <Check size={13} /> {reviewMap['summary'] === 'accepted' ? 'Accepted' : 'Accept'}
                          </button>
                          <button
                            type="button"
                            className={`ats-reject-btn ${reviewMap['summary'] === 'rejected' ? 'active' : ''}`}
                            onClick={() => setSuggestionStatus('summary', 'rejected')}
                          >
                            <X size={13} /> Reject
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Bullet Point Improvements */}
                  {(improvements.bulletImprovements || []).map((item, idx) => {
                    const key = `bullet-${idx}`;
                    return (
                      <div key={key} className={`ats-suggestion-item ${reviewMap[key] || ''}`}>
                        <div style={{ fontWeight: '700', fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                          Bullet Point Improvement #{idx + 1}
                        </div>
                        <div className="ats-diff-box ats-diff-old">
                          <strong>Original:</strong> {item.original}
                        </div>
                        <div className="ats-diff-box ats-diff-new">
                          <strong>Improved:</strong> {item.improved}
                        </div>
                        <div className="ats-review-actions">
                          <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{item.reason}</span>
                          <div className="ats-btn-group">
                            <button type="button" className="ats-accept-btn" onClick={() => handleCopyText(item.improved)}>
                              <Copy size={13} /> Copy
                            </button>
                            <button
                              type="button"
                              className={`ats-accept-btn ${reviewMap[key] === 'accepted' ? 'active' : ''}`}
                              onClick={() => setSuggestionStatus(key, 'accepted')}
                            >
                              <Check size={13} /> {reviewMap[key] === 'accepted' ? 'Accepted' : 'Accept'}
                            </button>
                            <button
                              type="button"
                              className={`ats-reject-btn ${reviewMap[key] === 'rejected' ? 'active' : ''}`}
                              onClick={() => setSuggestionStatus(key, 'rejected')}
                            >
                              <X size={13} /> Reject
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {/* Project Description Improvements */}
                  {(improvements.projectImprovements || []).map((proj, idx) => {
                    const key = `project-${idx}`;
                    return (
                      <div key={key} className={`ats-suggestion-item ${reviewMap[key] || ''}`}>
                        <div style={{ fontWeight: '700', fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                          Project Description Upgrade: {proj.projectName || `Project #${idx + 1}`}
                        </div>
                        {proj.original && (
                          <div className="ats-diff-box ats-diff-old">
                            <strong>Original:</strong> {proj.original}
                          </div>
                        )}
                        <div className="ats-diff-box ats-diff-new">
                          <strong>Improved:</strong> {proj.improved}
                        </div>
                        <div className="ats-review-actions">
                          <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{proj.reason}</span>
                          <div className="ats-btn-group">
                            <button type="button" className="ats-accept-btn" onClick={() => handleCopyText(proj.improved)}>
                              <Copy size={13} /> Copy
                            </button>
                            <button
                              type="button"
                              className={`ats-accept-btn ${reviewMap[key] === 'accepted' ? 'active' : ''}`}
                              onClick={() => setSuggestionStatus(key, 'accepted')}
                            >
                              <Check size={13} /> {reviewMap[key] === 'accepted' ? 'Accepted' : 'Accept'}
                            </button>
                            <button
                              type="button"
                              className={`ats-reject-btn ${reviewMap[key] === 'rejected' ? 'active' : ''}`}
                              onClick={() => setSuggestionStatus(key, 'rejected')}
                            >
                              <X size={13} /> Reject
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {/* Keyword & Skill Verification Guidance (Stacked Single Column) */}
                  {(improvements.keywordSuggestions || []).length > 0 && (
                    <div className="ats-suggestion-item">
                      <strong style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                        Keyword Placement Guidance
                      </strong>
                      <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.82rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        {improvements.keywordSuggestions.map((k, i) => (
                          <li key={i}>
                            <strong style={{ color: 'var(--text-primary)' }}>{k.keyword}:</strong> {k.guidance}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {(improvements.skillRecommendations || []).length > 0 && (
                    <div className="ats-suggestion-item">
                      <strong style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                        Technical Skills to Verify &amp; Highlight
                      </strong>
                      <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.82rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        {improvements.skillRecommendations.map((s, i) => (
                          <li key={i}>
                            <strong style={{ color: 'var(--text-primary)' }}>{s.skill}:</strong> {s.note}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Apply Accepted Changes */}
                  <div style={{ display: 'flex', justifyContent: 'flex-end', flexWrap: 'wrap', gap: '12px', paddingTop: '8px' }}>
                    <button
                      type="button"
                      className="btn-outline-action"
                      onClick={() => navigate('/resume')}
                      style={{ padding: '10px 18px', borderRadius: '10px', fontSize: '0.86rem', fontWeight: '600', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                    >
                      <span>Open Resume Builder</span>
                      <ArrowRight size={15} />
                    </button>
                    <button
                      type="button"
                      className="btn-orange-gradient"
                      onClick={handleApplyAcceptedToBuilder}
                      style={{ padding: '10px 18px', borderRadius: '10px', fontSize: '0.86rem', fontWeight: '700', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                    >
                      <CheckCircle2 size={16} />
                      <span>Save Accepted Changes to Resume Builder</span>
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* 9. Download ATS Report (PDF) */}
            <div className="ats-download-card glass-card">
              <h3 className="ats-panel-heading">
                <span className="ats-section-num">9</span>
                <Download size={19} className="orange-text" />
                <span>Download ATS Report (PDF)</span>
              </h3>
              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                Export your complete ATS compatibility report ({report.overallScore}/100), keyword match breakdown, missing keywords, improvement suggestions, and accepted AI rewrites as a PDF document.
              </p>
              <button
                type="button"
                className="btn-orange-gradient ats-analyze-btn"
                onClick={handleDownloadPDF}
              >
                <Download size={18} />
                <span>Download ATS Report (PDF)</span>
              </button>
            </div>
          </section>
        )}
      </div>

      {toastMsg && (
        <div
          style={{
            position: 'fixed',
            bottom: '84px',
            right: '24px',
            zIndex: 99999,
            background: '#0f172a',
            color: '#ffffff',
            padding: '12px 20px',
            borderRadius: '10px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.25)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontSize: '0.88rem',
            fontWeight: '600'
          }}
        >
          <CheckCircle2 size={18} style={{ color: '#10b981' }} />
          <span>{toastMsg}</span>
        </div>
      )}
    </main>
  );
}

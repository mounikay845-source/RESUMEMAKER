import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { 
  Sparkles, ArrowLeft, ArrowRight, CheckCircle2, Briefcase, GraduationCap, 
  Wand2, Target, Award, Code, Check, FileText, RefreshCw, Zap, Download, Printer, Edit3, Key, Cpu, ShieldCheck, Plus, Upload, Trash2
} from 'lucide-react';
import { generateAIResumeData, getGeminiApiKey, setGeminiApiKey } from '../services/aiService';
import ResumeTemplateRenderer from '../components/templates/index.jsx';
import './AIResumeWizard.css';

export default function AIResumeWizard() {
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedResume, setGeneratedResume] = useState(null);

  // Wizard State
  const [targetRole, setTargetRole] = useState('AI Developer | Python Engineer');
  const [customRole, setCustomRole] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('redoyanul-ai-dev');
  const [uploadedResumeFile, setUploadedResumeFile] = useState(null);
  const [rolesList, setRolesList] = useState([
    'AI Developer | Python Engineer',
    'Software Engineer',
    'Full Stack Developer',
    'Frontend Developer (React)',
    'Backend Engineer (Java/Node)',
    'Data Scientist / ML Engineer',
    'Web Developer',
    'UI/UX Designer',
    'DevOps Engineer'
  ]);
  const [newRoleInput, setNewRoleInput] = useState('');
  const [isAddingRolePage, setIsAddingRolePage] = useState(false);
  const [roleAddedFeedback, setRoleAddedFeedback] = useState('');
  const [experienceLevel, setExperienceLevel] = useState('Fresh Graduate');
  const [resumeTone, setResumeTone] = useState('ats');
  const [selectedSkills, setSelectedSkills] = useState([
    'Python 3.12', 'PyTorch', 'TensorFlow', 'LLMs & RAG', 'FastAPI', 'React', 'JavaScript', 'HTML/CSS', 'Node.js', 'SQL'
  ]);
  const [customSkill, setCustomSkill] = useState('');
  const [jobDescription, setJobDescription] = useState('');

  // API Key State
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [showKeyInput, setShowKeyInput] = useState(false);
  const [keySavedMessage, setKeySavedMessage] = useState('');

  useEffect(() => {
    setApiKeyInput(getGeminiApiKey());
  }, []);

  const handleSaveApiKey = () => {
    setGeminiApiKey(apiKeyInput);
    setKeySavedMessage('API Key saved successfully!');
    setTimeout(() => setKeySavedMessage(''), 3000);
  };

  const handleAddNewRole = () => {
    const trimmed = newRoleInput.trim();
    if (trimmed) {
      if (!rolesList.includes(trimmed)) {
        setRolesList(prev => [...prev, trimmed]);
      }
      setTargetRole(trimmed);
      setNewRoleInput('');
      setRoleAddedFeedback(`Added "${trimmed}" to target roles.`);
      setTimeout(() => setRoleAddedFeedback(''), 2500);
    }
  };

  const handleRemoveRole = (roleToRemove) => {
    if (rolesList.length <= 1) return;
    const updated = rolesList.filter(r => r !== roleToRemove);
    setRolesList(updated);
    if (targetRole === roleToRemove) {
      setTargetRole(updated[0]);
    }
  };

  // Popular Skills Pool
  const skillPool = [
    'React', 'JavaScript', 'Python', 'C++', 'Java', 'Node.js', 
    'HTML/CSS', 'SQL', 'MySQL', 'Git & GitHub', 'REST APIs', 
    'Tailwind CSS', 'Redux', 'MongoDB', 'AWS', 'Docker'
  ];

  // Experience Level Options
  const expLevels = [
    { id: 'Student / Fresh Graduate', label: 'Student / Fresh Graduate (0 Experience)', desc: '0 years experience • Focus strictly on projects & academics (No Work Exp section generated)' },
    { id: 'Entry Level', label: 'Entry Level Engineer (1-2 yrs)', desc: '1-2 years • Junior developer & internship experience' },
    { id: 'Mid Level', label: 'Mid-Level Professional (2-5 yrs)', desc: '2-5 years • Production software & feature delivery' },
    { id: 'Senior Level', label: 'Senior / Lead Engineer (5+ yrs)', desc: '5+ years • System architecture & tech leadership' }
  ];

  // Resume Tone Options
  const toneOptions = [
    { id: 'ats', name: 'ATS Optimized (High Impact)', desc: 'Action verbs, metric-focused bullet points for keyword parsing' },
    { id: 'corporate', name: 'Corporate & Formal', desc: 'Structured professional phrasing suited for top enterprise firms' },
    { id: 'creative', name: 'Modern & Creative', desc: 'Engaging, concise narrative highlighting innovation & leadership' }
  ];

  const handleToggleSkill = (skill) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter(s => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const handleAddCustomSkill = () => {
    if (customSkill.trim() && !selectedSkills.includes(customSkill.trim())) {
      setSelectedSkills([...selectedSkills, customSkill.trim()]);
      setCustomSkill('');
    }
  };

  const handleNextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(prev => prev + 1);
    } else {
      handleGenerateResume();
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleGenerateResume = async () => {
    setIsGenerating(true);
    setCurrentStep(4); // Show Loading Screen

    const activeRole = targetRole === 'Other' && customRole.trim() ? customRole.trim() : targetRole;
    
    // User Profile stored in localStorage or fallback default
    const savedProfile = JSON.parse(localStorage.getItem('userProfileData') || '{}');

    const wizardPayload = {
      targetRole: activeRole,
      experienceLevel,
      resumeTone,
      selectedSkills,
      jobDescription
    };

    try {
      const resultData = await generateAIResumeData(wizardPayload, savedProfile);
      
      setGeneratedResume(resultData);
      
      // Store in localStorage for optional persistence
      localStorage.setItem('aiGeneratedResume', JSON.stringify(resultData));

      // Show Step 5 (AI Resume Preview & Download Screen)
      setTimeout(() => {
        setIsGenerating(false);
        setCurrentStep(5);
      }, 1200);
    } catch (err) {
      console.error('AI Generation Failed:', err);
      setIsGenerating(false);
      setCurrentStep(3);
    }
  };

  const handlePrintDownload = () => {
    window.print();
  };

  const handleOpenBuilderWithData = () => {
    localStorage.setItem('hasNewAIResume', 'true');
    localStorage.removeItem('aiEditorDirect');
    navigate('/resume', { state: { aiGeneratedResume: generatedResume, selectedTemplate, fromAIWizard: true, initialMode: 'editor' } });
  };

  const activeApiKey = getGeminiApiKey();

  return (
    <div className="ai-wizard-page">
      <Header />

      <main className="ai-wizard-container">
        {/* WIZARD HEADER & PROGRESS INDICATOR */}
        {currentStep <= 3 && (
          <div className="wizard-header-card glass-card">
            <div className="wizard-title-badge">
              <Sparkles size={18} className="orange-text pulse-glow" />
              <span>AI Resume Generator (Google Gemini Powered)</span>
            </div>
            <h1 className="wizard-main-heading">Create an ATS-Optimized AI Resume in Seconds</h1>
            <p className="wizard-sub-heading">
              Select your target role, experience level, and preferred tone to generate a tailored resume.
            </p>

            {/* Step Stepper Navigation */}
            <div className="wizard-stepper-bar">
              <div className={`step-item ${currentStep >= 1 ? 'active' : ''} ${currentStep > 1 ? 'completed' : ''}`}>
                <div className="step-circle">{currentStep > 1 ? <Check size={16} /> : '1'}</div>
                <span className="step-label">Role & Experience</span>
              </div>
              <div className="step-connector"></div>

              <div className={`step-item ${currentStep >= 2 ? 'active' : ''} ${currentStep > 2 ? 'completed' : ''}`}>
                <div className="step-circle">{currentStep > 2 ? <Check size={16} /> : '2'}</div>
                <span className="step-label">Skills & Tone</span>
              </div>
              <div className="step-connector"></div>

              <div className={`step-item ${currentStep >= 3 ? 'active' : ''}`}>
                <div className="step-circle">3</div>
                <span className="step-label">AI Engine & Generate</span>
              </div>
            </div>
          </div>
        )}

        {/* STEP 1: TARGET ROLE & EXPERIENCE LEVEL */}
        {currentStep === 1 && !isAddingRolePage && (
          <div className="wizard-card-body glass-card">
            {/* Optional Resume Upload Dropzone */}
            <div style={{ marginBottom: '24px', padding: '16px', background: 'rgba(255, 107, 0, 0.05)', borderRadius: '10px', border: '1px dashed rgba(255, 107, 0, 0.3)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
                <div>
                  <strong style={{ fontSize: '0.9rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <FileText size={16} className="orange-text" /> Upload Existing Resume (Optional)
                  </strong>
                  <p style={{ margin: '3px 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Upload your current CV (PDF/DOCX) to help AI extract skills &amp; experience
                  </p>
                </div>
                <label className="btn-outline-action" style={{ cursor: 'pointer', padding: '6px 14px', fontSize: '0.8rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <Upload size={14} /> {uploadedResumeFile ? uploadedResumeFile.name : 'Choose File'}
                  <input 
                    type="file" 
                    accept=".pdf,.doc,.docx,.txt" 
                    style={{ display: 'none' }} 
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        setUploadedResumeFile(e.target.files[0]);
                      }
                    }} 
                  />
                </label>
              </div>
              {uploadedResumeFile && (
                <div style={{ marginTop: '8px', fontSize: '0.78rem', color: '#10b981', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <CheckCircle2 size={13} /> Attached: {uploadedResumeFile.name} (Ready for AI extraction)
                </div>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
              <div>
                <h2 className="step-section-heading" style={{ marginBottom: '4px' }}>
                  <Briefcase className="orange-text" size={22} />
                  What is your Target Job Role?
                </h2>
                <p className="step-section-sub" style={{ margin: 0 }}>Choose a preset role or click Add Role to add custom roles.</p>
              </div>
              <button
                type="button"
                className="btn-orange-gradient"
                onClick={() => setIsAddingRolePage(true)}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '10px 18px', borderRadius: '10px', fontWeight: '700', fontSize: '0.88rem', cursor: 'pointer', whiteSpace: 'nowrap' }}
              >
                <Plus size={16} />
                <span>Add Role</span>
              </button>
            </div>

            <div className="role-presets-grid">
              {rolesList.map((r) => (
                <button 
                  key={r} 
                  className={`role-chip-btn ${targetRole === r ? 'selected' : ''}`}
                  onClick={() => setTargetRole(r)}
                >
                  <Target size={16} />
                  <span>{r}</span>
                  {targetRole === r && <CheckCircle2 size={16} className="check-icon" />}
                </button>
              ))}
            </div>

            <h3 className="sub-section-title" style={{ marginTop: '32px' }}>
              <GraduationCap className="orange-text" size={20} />
              Select Experience Level
            </h3>

            <div className="exp-levels-grid">
              {expLevels.map((lvl) => (
                <div 
                  key={lvl.id}
                  className={`exp-card ${experienceLevel === lvl.id ? 'selected' : ''}`}
                  onClick={() => setExperienceLevel(lvl.id)}
                >
                  <div className="exp-header">
                    <strong>{lvl.label}</strong>
                    {experienceLevel === lvl.id && <CheckCircle2 size={18} className="orange-text" />}
                  </div>
                  <p>{lvl.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* DEDICATED ADD ROLES SUB-PAGE */}
        {currentStep === 1 && isAddingRolePage && (
          <div className="wizard-card-body glass-card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
              <button
                type="button"
                className="btn-outline-action"
                onClick={() => setIsAddingRolePage(false)}
                style={{ padding: '8px 16px', fontSize: '0.86rem' }}
              >
                <ArrowLeft size={16} /> Back to Role &amp; Experience
              </button>
              <span style={{ fontSize: '0.82rem', fontWeight: '600', color: 'var(--text-secondary)' }}>
                Selected: <strong className="orange-text">{targetRole}</strong>
              </span>
            </div>

            <h2 className="step-section-heading">
              <Briefcase className="orange-text" size={22} />
              Add Custom Job Roles
            </h2>
            <p className="step-section-sub">
              Add one or more target job roles below, then select the role you want to build your resume for.
            </p>

            <div className="add-custom-role-row" style={{ display: 'flex', gap: '10px', marginBottom: '12px' }}>
              <input 
                type="text" 
                placeholder="Enter job role (e.g. Cloud Architect, Cybersecurity Analyst, ML Engineer...)" 
                value={newRoleInput}
                onChange={(e) => setNewRoleInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddNewRole()}
                className="clean-input-field"
                style={{ flex: 1 }}
                autoFocus
              />
              <button 
                type="button" 
                className="btn-orange-gradient" 
                onClick={handleAddNewRole}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', whiteSpace: 'nowrap', padding: '10px 20px', borderRadius: '10px', fontWeight: '700' }}
              >
                <Plus size={16} />
                <span>Add Role</span>
              </button>
            </div>

            {roleAddedFeedback && (
              <div style={{ marginBottom: '16px', fontSize: '0.84rem', color: '#10b981', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: '600' }}>
                <CheckCircle2 size={15} /> {roleAddedFeedback}
              </div>
            )}

            <h3 className="sub-section-title" style={{ marginTop: '24px' }}>
              <Target className="orange-text" size={18} />
              Available Roles ({rolesList.length})
            </h3>
            <div className="role-presets-grid">
              {rolesList.map((r) => (
                <div
                  key={r}
                  className={`role-chip-btn ${targetRole === r ? 'selected' : ''}`}
                  onClick={() => setTargetRole(r)}
                  style={{ cursor: 'pointer' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 1, minWidth: 0 }}>
                    <Target size={16} style={{ flexShrink: 0 }} />
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{r}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
                    {targetRole === r && <CheckCircle2 size={16} className="check-icon" />}
                    {rolesList.length > 1 && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemoveRole(r);
                        }}
                        title="Remove role"
                        style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer', display: 'inline-flex', padding: '2px' }}
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '28px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <button
                type="button"
                className="btn-orange-gradient wizard-next-btn"
                onClick={() => setIsAddingRolePage(false)}
              >
                <span>Done &amp; Return</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: SKILLS & RESUME TONE */}
        {currentStep === 2 && (
          <div className="wizard-card-body glass-card">
            <h2 className="step-section-heading">
              <Code className="orange-text" size={22} />
              Select Skills to Highlight
            </h2>
            <p className="step-section-sub">Choose core technical and soft skills for AI customization.</p>

            <div className="skills-tags-selector">
              {skillPool.map((skill) => {
                const isSelected = selectedSkills.includes(skill);
                return (
                  <button 
                    key={skill}
                    className={`skill-tag-pill ${isSelected ? 'active' : ''}`}
                    onClick={() => handleToggleSkill(skill)}
                  >
                    <span>{skill}</span>
                    {isSelected ? <Check size={14} /> : <Zap size={14} className="add-icon" />}
                  </button>
                );
              })}
            </div>

            <div className="add-custom-skill-row">
              <input 
                type="text" 
                placeholder="Add custom skill (e.g. GraphQL, Tailwind)..." 
                value={customSkill}
                onChange={(e) => setCustomSkill(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddCustomSkill()}
                className="clean-input-field"
              />
              <button type="button" className="btn-orange-gradient" onClick={handleAddCustomSkill}>
                Add Skill
              </button>
            </div>

            <h3 className="sub-section-title" style={{ marginTop: '32px' }}>
              <Wand2 className="orange-text" size={20} />
              Select Resume Writing Tone
            </h3>

            <div className="tone-options-grid">
              {toneOptions.map((tone) => (
                <div 
                  key={tone.id}
                  className={`tone-card ${resumeTone === tone.id ? 'selected' : ''}`}
                  onClick={() => setResumeTone(tone.id)}
                >
                  <div className="tone-header">
                    <strong>{tone.name}</strong>
                    {resumeTone === tone.id && <CheckCircle2 size={18} className="orange-text" />}
                  </div>
                  <p>{tone.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 3: JOB DESCRIPTION MATCH & AI MODEL CONFIG */}
        {currentStep === 3 && (
          <div className="wizard-card-body glass-card">
            <h2 className="step-section-heading">
              <FileText className="orange-text" size={22} />
              Target Job Description (Optional)
            </h2>
            <p className="step-section-sub">
              Paste the job posting text below for AI keyword optimization and unique match scoring.
            </p>

            <div className="jd-input-container">
              <textarea 
                className="clean-textarea-field"
                rows={4}
                placeholder="Paste Job Description here (e.g. We are looking for an AI Developer or Python Engineer skilled in PyTorch, LLMs, FastAPI, and model optimization...)"
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
              />
            </div>

            <h3 className="sub-section-title" style={{ marginTop: '24px' }}>
              <Zap className="orange-text" size={20} />
              Choose Resume Layout Template
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px', marginTop: '10px' }}>
              {[
                { id: 'redoyanul-ai-dev', name: '⚡ Redoyanul AI & Python Engineer', desc: 'Inspired by redoyanulhaque.me — Dark tech banner, AI skills & metrics' },
                { id: 'ats-professional', name: '📄 ATS Professional Standard', desc: 'Single-column high-scoring ATS standard layout' },
                { id: 'modern-developer', name: '💎 Modern Developer', desc: 'Dark modern header with skills badges & clean columns' },
                { id: 'generalist-tech-pills', name: '🛠️ Generalist Tech Pills', desc: '2-column layout with circular section icons' },
              ].map(tmpl => (
                <div
                  key={tmpl.id}
                  onClick={() => setSelectedTemplate(tmpl.id)}
                  style={{
                    padding: '12px 14px',
                    borderRadius: '8px',
                    border: selectedTemplate === tmpl.id ? '2px solid #ff6b00' : '1px solid rgba(255,107,0,0.2)',
                    background: selectedTemplate === tmpl.id ? 'rgba(255,107,0,0.12)' : 'rgba(255,255,255,0.03)',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  <div style={{ fontWeight: '700', fontSize: '0.84rem', color: selectedTemplate === tmpl.id ? '#ff6b00' : 'var(--text-primary)', marginBottom: '4px' }}>
                    {tmpl.name}
                  </div>
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>{tmpl.desc}</div>
                </div>
              ))}
            </div>

            <div className="ai-summary-preview-box" style={{ marginTop: '24px' }}>
              <Sparkles size={18} className="orange-text pulse-glow" />
              <span>
                Ready to generate tailored AI resume for <strong>{targetRole}</strong> using <strong>{selectedTemplate === 'redoyanul-ai-dev' ? 'Redoyanul AI & Python' : selectedTemplate}</strong> template.
              </span>
            </div>
          </div>
        )}

        {/* STEP 4: GENERATING SPINNER */}
        {currentStep === 4 && (
          <div className="wizard-card-body glass-card text-center loading-step-box">
            <div className="ai-loading-spinner-wrapper">
              <RefreshCw size={48} className="orange-text spin-animation" />
              <Sparkles size={24} className="sparkles-center pulse-glow" />
            </div>
            <h2 className="loading-title">Generating Unique AI Resume...</h2>
            <p className="loading-sub">
              Synthesizing ATS action bullet points, formulating executive summary, and structuring skills for <strong>{targetRole}</strong>.
            </p>
            <div className="progress-status-pill">
              <CheckCircle2 size={16} className="green-text" /> 
              AI Synthesis Active...
            </div>
          </div>
        )}

        {/* STEP 5: DEDICATED AI GENERATED RESUME RESULT & DOWNLOAD PAGE */}
        {currentStep === 5 && generatedResume && (
          <div className="ai-result-page-container">
            {/* Top Action Bar for AI Result */}
            <div className="ai-result-top-bar glass-card">
              <div className="result-left-info">
                <button className="btn-outline-action back-ai-inputs-btn" onClick={() => setCurrentStep(1)}>
                  <ArrowLeft size={16} /> Edit AI Inputs
                </button>
                <div className="ai-badge-chip">
                  <Sparkles size={16} className="orange-text pulse-glow" />
                  <span>AI Resume Ready</span>
                </div>
              </div>

              <div className="result-right-actions">
                <button className="btn-orange-gradient action-btn-main" onClick={handlePrintDownload}>
                  <Download size={18} /> Download PDF
                </button>

                <button className="panel-pr-btn action-btn-sub" onClick={handleGenerateResume} title="Re-run AI API to generate new unique variation">
                  <RefreshCw size={16} /> Re-Generate AI
                </button>

                <button className="panel-pr-btn action-btn-sub" onClick={handleOpenBuilderWithData} title="Open in Template Builder">
                  <Edit3 size={16} /> Edit in Builder
                </button>
              </div>
            </div>

            {/* Resume Sheet Preview */}
            <div className="ai-resume-paper-container">
              <div className="paper-sheet-wrap">
                <ResumeTemplateRenderer templateId={selectedTemplate} data={generatedResume} />
              </div>
            </div>
          </div>
        )}

        {/* FOOTER NAVIGATION BUTTONS (For Steps 1-3) */}
        {currentStep <= 3 && !isAddingRolePage && (
          <div className="wizard-footer-actions">
            {currentStep > 1 ? (
              <button className="btn-outline-action" onClick={handlePrevStep}>
                <ArrowLeft size={16} /> Previous Step
              </button>
            ) : <div />}

            <button className="btn-orange-gradient wizard-next-btn" onClick={handleNextStep}>
              <span>{currentStep === 3 ? '✨ Generate Final AI Resume' : 'Continue Next Step'}</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

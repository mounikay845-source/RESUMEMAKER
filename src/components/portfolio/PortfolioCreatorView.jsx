import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  ExternalLink,
  FileUp,
  Globe,
  Image as ImageIcon,
  Palette,
  Plus,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Trash2,
  Upload,
  User
} from 'lucide-react';
import PortfolioTemplateRenderer from './PortfolioTemplateRenderer';
import {
  BACKGROUND_OPTIONS,
  DEFAULT_SECTION_VISIBILITY,
  FONT_OPTIONS,
  getTemplateById
} from './portfolioTemplatesConfig';
import {
  SKILL_GROUPS,
  mapExtractedResumeTextToPortfolio,
  mapSavedBuilderResumeToPortfolio
} from './portfolioService';
import { extractResumeTextHybrid } from '../../services/atsClientService';

const SECTION_TOGGLE_LABELS = [
  { key: 'home', label: 'Hero Header' },
  { key: 'about', label: 'About' },
  { key: 'skills', label: 'Skills' },
  { key: 'projects', label: 'Projects' },
  { key: 'education', label: 'Education' },
  { key: 'experience', label: 'Experience' },
  { key: 'certifications', label: 'Certifications' },
  { key: 'contact', label: 'Contact' }
];

export default function PortfolioCreatorView({
  portfolio,
  onUpdatePortfolio,
  onChangeTemplate,
  onBackToGallery,
  onGenerateFullPreview,
  onPublish,
  onDownload,
  onShowToast
}) {
  const template = getTemplateById(portfolio.templateId);
  const customization = {
    primaryColor: portfolio.customization?.primaryColor || template.primaryColor,
    secondaryColor: portfolio.customization?.secondaryColor || template.secondaryColor,
    fontStyle: portfolio.customization?.fontStyle || template.fontFamily,
    backgroundStyle: portfolio.customization?.backgroundStyle || 'template-default',
    sectionVisibility: {
      ...DEFAULT_SECTION_VISIBILITY,
      ...(portfolio.customization?.sectionVisibility || {})
    }
  };

  const [skillDrafts, setSkillDrafts] = useState({});
  const [isImportingFile, setIsImportingFile] = useState(false);
  const resumeInputRef = useRef(null);
  const photoInputRef = useRef(null);

  const updatePersonal = (field, value) => {
    onUpdatePortfolio((prev) => ({
      ...prev,
      personal: { ...prev.personal, [field]: value }
    }));
  };

  const updateCustomization = (field, value) => {
    onUpdatePortfolio((prev) => ({
      ...prev,
      customization: {
        ...(prev.customization || {}),
        [field]: value
      }
    }));
  };

  const toggleSectionVisibility = (sectionKey) => {
    updateCustomization('sectionVisibility', {
      ...customization.sectionVisibility,
      [sectionKey]: !customization.sectionVisibility[sectionKey]
    });
  };

  const handleResetCustomization = () => {
    onUpdatePortfolio((prev) => ({
      ...prev,
      customization: {
        primaryColor: template.primaryColor,
        secondaryColor: template.secondaryColor,
        fontStyle: template.fontFamily,
        backgroundStyle: 'template-default',
        sectionVisibility: { ...DEFAULT_SECTION_VISIBILITY }
      }
    }));
    onShowToast?.('Customization reset to template defaults.');
  };

  const handleImportSavedResume = () => {
    onUpdatePortfolio((prev) => {
      const mapped = mapSavedBuilderResumeToPortfolio(prev);
      return {
        ...mapped,
        templateId: prev.templateId,
        templateCategory: prev.templateCategory,
        customization: prev.customization
      };
    });
    onShowToast?.('Imported your saved CareerCraft resume details into the selected template.');
  };

  const handleResumeFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsImportingFile(true);
    try {
      const result = await extractResumeTextHybrid(file);
      if (!result?.text?.trim()) {
        onShowToast?.('Could not read text from the uploaded file.');
        return;
      }
      onUpdatePortfolio((prev) => {
        const mapped = mapExtractedResumeTextToPortfolio(result.text, prev);
        return {
          ...mapped,
          templateId: prev.templateId,
          templateCategory: prev.templateCategory,
          customization: prev.customization
        };
      });
      onShowToast?.(`Imported data from ${file.name} into "${template.name}".`);
    } catch {
      onShowToast?.('Failed to parse resume file. Try PDF/DOCX or fill details below.');
    } finally {
      setIsImportingFile(false);
      e.target.value = '';
    }
  };

  const handleProfilePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updatePersonal('profilePhoto', reader.result);
        onShowToast?.('Profile image updated!');
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  /* Skills */
  const handleAddSkill = (groupKey) => {
    const raw = (skillDrafts[groupKey] || '').trim();
    if (!raw) return;
    const additions = raw.split(',').map((s) => s.trim()).filter(Boolean);
    onUpdatePortfolio((prev) => {
      const existing = Array.isArray(prev.skills?.[groupKey]) ? prev.skills[groupKey] : [];
      const merged = Array.from(new Set([...existing, ...additions]));
      return {
        ...prev,
        skills: { ...(prev.skills || {}), [groupKey]: merged }
      };
    });
    setSkillDrafts((d) => ({ ...d, [groupKey]: '' }));
  };

  const handleRemoveSkill = (groupKey, skillIndex) => {
    onUpdatePortfolio((prev) => ({
      ...prev,
      skills: {
        ...(prev.skills || {}),
        [groupKey]: (prev.skills?.[groupKey] || []).filter((_, i) => i !== skillIndex)
      }
    }));
  };

  /* Projects */
  const handleAddProject = () => {
    onUpdatePortfolio((prev) => ({
      ...prev,
      projects: [
        ...(prev.projects || []),
        { id: Date.now(), name: '', image: '', description: '', technologies: '', githubUrl: '', liveDemoUrl: '' }
      ]
    }));
  };

  const handleUpdateProject = (idx, field, val) => {
    onUpdatePortfolio((prev) => ({
      ...prev,
      projects: (prev.projects || []).map((item, i) => (i === idx ? { ...item, [field]: val } : item))
    }));
  };

  const handleRemoveProject = (idx) => {
    onUpdatePortfolio((prev) => ({
      ...prev,
      projects: (prev.projects || []).filter((_, i) => i !== idx)
    }));
  };

  /* Education */
  const handleAddEducation = () => {
    onUpdatePortfolio((prev) => ({
      ...prev,
      education: [
        ...(prev.education || []),
        { id: Date.now(), collegeName: '', degreeBranch: '', graduationYear: '', cgpa: '', additionalEducation: '' }
      ]
    }));
  };

  const handleUpdateEducation = (idx, field, val) => {
    onUpdatePortfolio((prev) => ({
      ...prev,
      education: (prev.education || []).map((item, i) => (i === idx ? { ...item, [field]: val } : item))
    }));
  };

  const handleRemoveEducation = (idx) => {
    onUpdatePortfolio((prev) => ({
      ...prev,
      education: (prev.education || []).filter((_, i) => i !== idx)
    }));
  };

  /* Experience */
  const handleAddExperience = () => {
    onUpdatePortfolio((prev) => ({
      ...prev,
      experience: [
        ...(prev.experience || []),
        { id: Date.now(), companyName: '', jobTitle: '', internshipDetails: '', duration: '', responsibilities: '' }
      ]
    }));
  };

  const handleUpdateExperience = (idx, field, val) => {
    onUpdatePortfolio((prev) => ({
      ...prev,
      experience: (prev.experience || []).map((item, i) => (i === idx ? { ...item, [field]: val } : item))
    }));
  };

  const handleRemoveExperience = (idx) => {
    onUpdatePortfolio((prev) => ({
      ...prev,
      experience: (prev.experience || []).filter((_, i) => i !== idx)
    }));
  };

  /* Certifications */
  const handleAddCertification = () => {
    onUpdatePortfolio((prev) => ({
      ...prev,
      certifications: [
        ...(prev.certifications || []),
        { id: Date.now(), title: '', issuer: '', year: '' }
      ]
    }));
  };

  const handleUpdateCertification = (idx, field, val) => {
    onUpdatePortfolio((prev) => ({
      ...prev,
      certifications: (prev.certifications || []).map((item, i) => (i === idx ? { ...item, [field]: val } : item))
    }));
  };

  const handleRemoveCertification = (idx) => {
    onUpdatePortfolio((prev) => ({
      ...prev,
      certifications: (prev.certifications || []).filter((_, i) => i !== idx)
    }));
  };

  return (
    <div className="pfv-stack">
      {/* Top Bar */}
      <section className="pfv-card glass-card glow-card-orange">
        <div className="pfv-card-header">
          <div className="pfv-title-group">
            <button type="button" className="pfv-btn-secondary" onClick={onBackToGallery}>
              <ArrowLeft size={16} /> Back to Templates
            </button>
            <div>
              <h1 className="pfv-sec-heading">
                <Sparkles size={20} className="orange-text" />
                <span>Create & Customize Portfolio</span>
                <span className="pfv-count-pill">{template.name} ({template.category.toUpperCase()})</span>
              </h1>
              <p className="pfv-sec-sub">
                Import your resume or fill your details below, customize colors & sections, and preview live.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button type="button" className="pfv-btn-secondary" onClick={onChangeTemplate}>
              Change Template
            </button>
            <button type="button" className="btn-orange-gradient pfv-btn-primary" onClick={onGenerateFullPreview}>
              <ExternalLink size={16} />
              <span>Generate Portfolio</span>
            </button>
          </div>
        </div>

        {/* Step 8: Import Resume or Saved Data */}
        <div className="pfv-import-banner">
          <div>
            <div style={{ fontWeight: 800, fontSize: '0.96rem', color: 'var(--text-primary)' }}>
              Quick Fill Using Your Resume
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              Populate "{template.name}" automatically from a PDF/DOCX file or your saved Resume Builder profile.
            </div>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <input
              ref={resumeInputRef}
              type="file"
              accept=".pdf,.docx,.txt"
              style={{ display: 'none' }}
              onChange={handleResumeFileUpload}
            />
            <button
              type="button"
              className="pfv-btn-secondary"
              disabled={isImportingFile}
              onClick={() => resumeInputRef.current?.click()}
            >
              {isImportingFile ? <RefreshCw size={15} className="spin-icon" /> : <FileUp size={15} />}
              <span>{isImportingFile ? 'Extracting...' : 'Import PDF / DOCX'}</span>
            </button>

            <button type="button" className="pfv-btn-secondary" onClick={handleImportSavedResume}>
              <Upload size={15} />
              <span>Use Saved Resume</span>
            </button>
          </div>
        </div>
      </section>

      <div className="pfv-creator-layout">
        {/* LEFT COLUMN: CUSTOMIZATION + USER DATA FORMS */}
        <div className="pfv-creator-panel">
          {/* Step 9: Template Customization */}
          <section className="pfv-card glass-card">
            <div className="pfv-card-header">
              <div className="pfv-title-group">
                <span className="pfv-sec-num">1</span>
                <div>
                  <h2 className="pfv-sec-heading">
                    <Palette size={18} className="orange-text" />
                    <span>Template Customization</span>
                  </h2>
                  <p className="pfv-sec-sub">Fine-tune colors, typography, background, profile image, and sections.</p>
                </div>
              </div>
              <button type="button" className="pfv-btn-secondary" onClick={handleResetCustomization}>
                <RotateCcw size={14} /> Reset
              </button>
            </div>

            <div className="pfv-custom-grid">
              <div className="pfv-field-group">
                <label className="pfv-label" htmlFor="pfv-primary-color">Primary Color</label>
                <div className="pfv-color-input-row">
                  <input
                    id="pfv-primary-color"
                    type="color"
                    className="pfv-color-picker"
                    value={customization.primaryColor}
                    onChange={(e) => updateCustomization('primaryColor', e.target.value)}
                  />
                  <input
                    type="text"
                    className="pfv-input"
                    value={customization.primaryColor}
                    onChange={(e) => updateCustomization('primaryColor', e.target.value)}
                  />
                </div>
              </div>

              <div className="pfv-field-group">
                <label className="pfv-label" htmlFor="pfv-secondary-color">Secondary Color</label>
                <div className="pfv-color-input-row">
                  <input
                    id="pfv-secondary-color"
                    type="color"
                    className="pfv-color-picker"
                    value={customization.secondaryColor}
                    onChange={(e) => updateCustomization('secondaryColor', e.target.value)}
                  />
                  <input
                    type="text"
                    className="pfv-input"
                    value={customization.secondaryColor}
                    onChange={(e) => updateCustomization('secondaryColor', e.target.value)}
                  />
                </div>
              </div>

              <div className="pfv-field-group">
                <label className="pfv-label" htmlFor="pfv-font-select">Font Style</label>
                <select
                  id="pfv-font-select"
                  className="pfv-input"
                  value={customization.fontStyle}
                  onChange={(e) => updateCustomization('fontStyle', e.target.value)}
                >
                  {FONT_OPTIONS.map((font) => (
                    <option key={font.id} value={font.id}>{font.label}</option>
                  ))}
                </select>
              </div>

              <div className="pfv-field-group">
                <label className="pfv-label" htmlFor="pfv-bg-select">Background Style</label>
                <select
                  id="pfv-bg-select"
                  className="pfv-input"
                  value={customization.backgroundStyle}
                  onChange={(e) => updateCustomization('backgroundStyle', e.target.value)}
                >
                  {BACKGROUND_OPTIONS.map((bg) => (
                    <option key={bg.id} value={bg.id}>{bg.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pfv-field-group">
              <span className="pfv-label">Profile Image</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <input
                  ref={photoInputRef}
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={handleProfilePhotoUpload}
                />
                <button type="button" className="pfv-btn-secondary" onClick={() => photoInputRef.current?.click()}>
                  <ImageIcon size={15} />
                  <span>{portfolio.personal?.profilePhoto ? 'Replace Photo' : 'Upload Photo'}</span>
                </button>
                {portfolio.personal?.profilePhoto && (
                  <button
                    type="button"
                    className="pfv-btn-danger"
                    onClick={() => updatePersonal('profilePhoto', '')}
                  >
                    <Trash2 size={14} /> Remove Photo
                  </button>
                )}
              </div>
            </div>

            <div className="pfv-field-group">
              <span className="pfv-label">Section Visibility</span>
              <div className="pfv-visibility-grid">
                {SECTION_TOGGLE_LABELS.map((sec) => {
                  const active = !!customization.sectionVisibility[sec.key];
                  return (
                    <button
                      key={sec.key}
                      type="button"
                      className={`pfv-visibility-toggle ${active ? 'active' : ''}`}
                      onClick={() => toggleSectionVisibility(sec.key)}
                    >
                      <CheckCircle2 size={14} />
                      <span>{sec.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Personal Info */}
          <section className="pfv-card glass-card">
            <div className="pfv-card-header">
              <div className="pfv-title-group">
                <span className="pfv-sec-num">2</span>
                <div>
                  <h2 className="pfv-sec-heading">
                    <User size={18} className="orange-text" />
                    <span>Personal Information</span>
                  </h2>
                </div>
              </div>
            </div>

            <div className="pfv-two-col-inputs">
              <div className="pfv-field-group">
                <label className="pfv-label" htmlFor="pfv-full-name">Full Name</label>
                <input
                  id="pfv-full-name"
                  className="pfv-input"
                  value={portfolio.personal?.fullName || ''}
                  onChange={(e) => updatePersonal('fullName', e.target.value)}
                  placeholder="Your Full Name"
                />
              </div>

              <div className="pfv-field-group">
                <label className="pfv-label" htmlFor="pfv-prof-title">Professional Title</label>
                <input
                  id="pfv-prof-title"
                  className="pfv-input"
                  value={portfolio.personal?.professionalTitle || ''}
                  onChange={(e) => updatePersonal('professionalTitle', e.target.value)}
                  placeholder="e.g. Full Stack Developer"
                />
              </div>

              <div className="pfv-field-group">
                <label className="pfv-label" htmlFor="pfv-email">Email</label>
                <input
                  id="pfv-email"
                  className="pfv-input"
                  value={portfolio.personal?.email || ''}
                  onChange={(e) => updatePersonal('email', e.target.value)}
                  placeholder="you@example.com"
                />
              </div>

              <div className="pfv-field-group">
                <label className="pfv-label" htmlFor="pfv-phone">Phone Number</label>
                <input
                  id="pfv-phone"
                  className="pfv-input"
                  value={portfolio.personal?.phone || ''}
                  onChange={(e) => updatePersonal('phone', e.target.value)}
                  placeholder="+91 98765 43210"
                />
              </div>

              <div className="pfv-field-group">
                <label className="pfv-label" htmlFor="pfv-location">Location</label>
                <input
                  id="pfv-location"
                  className="pfv-input"
                  value={portfolio.personal?.location || ''}
                  onChange={(e) => updatePersonal('location', e.target.value)}
                  placeholder="City, Country"
                />
              </div>

              <div className="pfv-field-group">
                <label className="pfv-label" htmlFor="pfv-github">GitHub URL</label>
                <input
                  id="pfv-github"
                  className="pfv-input"
                  value={portfolio.personal?.githubUrl || ''}
                  onChange={(e) => updatePersonal('githubUrl', e.target.value)}
                  placeholder="https://github.com/username"
                />
              </div>
            </div>

            <div className="pfv-two-col-inputs">
              <div className="pfv-field-group">
                <label className="pfv-label" htmlFor="pfv-linkedin">LinkedIn URL</label>
                <input
                  id="pfv-linkedin"
                  className="pfv-input"
                  value={portfolio.personal?.linkedinUrl || ''}
                  onChange={(e) => updatePersonal('linkedinUrl', e.target.value)}
                  placeholder="https://linkedin.com/in/username"
                />
              </div>

              <div className="pfv-field-group">
                <label className="pfv-label" htmlFor="pfv-website">Portfolio / Social Website URL</label>
                <input
                  id="pfv-website"
                  className="pfv-input"
                  value={portfolio.personal?.websiteUrl || ''}
                  onChange={(e) => updatePersonal('websiteUrl', e.target.value)}
                  placeholder="https://yourwebsite.com"
                />
              </div>
            </div>

            <div className="pfv-field-group">
              <label className="pfv-label" htmlFor="pfv-about">About Me</label>
              <textarea
                id="pfv-about"
                className="pfv-textarea"
                value={portfolio.personal?.aboutMe || ''}
                onChange={(e) => updatePersonal('aboutMe', e.target.value)}
                placeholder="Summarize your real background, focus areas, and key strengths."
              />
            </div>
          </section>

          {/* Skills */}
          <section className="pfv-card glass-card">
            <div className="pfv-card-header">
              <div className="pfv-title-group">
                <span className="pfv-sec-num">3</span>
                <h2 className="pfv-sec-heading">Skills & Technologies</h2>
              </div>
            </div>

            <div className="pfv-stack">
              {SKILL_GROUPS.map((group) => {
                const items = portfolio.skills?.[group.key] || [];
                return (
                  <div key={group.key} className="pfv-skill-group-card">
                    <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                      {group.label}
                    </div>
                    <div className="pfv-skill-input-row">
                      <input
                        className="pfv-input"
                        value={skillDrafts[group.key] || ''}
                        onChange={(e) => setSkillDrafts((d) => ({ ...d, [group.key]: e.target.value }))}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddSkill(group.key);
                          }
                        }}
                        placeholder={group.placeholder}
                      />
                      <button type="button" className="pfv-btn-secondary" onClick={() => handleAddSkill(group.key)}>
                        <Plus size={14} /> Add
                      </button>
                    </div>
                    {items.length > 0 && (
                      <div className="pfv-skill-chips">
                        {items.map((skill, idx) => (
                          <span key={`${group.key}-${idx}`} className="pfv-skill-chip">
                            {skill}
                            <button
                              type="button"
                              className="pfv-skill-remove"
                              onClick={() => handleRemoveSkill(group.key, idx)}
                              aria-label={`Remove ${skill}`}
                            >
                              ×
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Projects */}
          <section className="pfv-card glass-card">
            <div className="pfv-card-header">
              <div className="pfv-title-group">
                <span className="pfv-sec-num">4</span>
                <h2 className="pfv-sec-heading">Projects</h2>
              </div>
            </div>

            <div className="pfv-stack">
              {(portfolio.projects || []).map((proj, idx) => (
                <div key={proj.id || idx} className="pfv-repeat-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong style={{ fontSize: '0.88rem', color: 'var(--text-primary)' }}>Project #{idx + 1}</strong>
                    <button type="button" className="pfv-btn-danger" onClick={() => handleRemoveProject(idx)}>
                      <Trash2 size={13} /> Remove
                    </button>
                  </div>
                  <div className="pfv-two-col-inputs">
                    <input
                      className="pfv-input"
                      placeholder="Project Name"
                      value={proj.name || ''}
                      onChange={(e) => handleUpdateProject(idx, 'name', e.target.value)}
                    />
                    <input
                      className="pfv-input"
                      placeholder="Technologies (e.g. React, Python)"
                      value={proj.technologies || ''}
                      onChange={(e) => handleUpdateProject(idx, 'technologies', e.target.value)}
                    />
                    <input
                      className="pfv-input"
                      placeholder="GitHub URL"
                      value={proj.githubUrl || ''}
                      onChange={(e) => handleUpdateProject(idx, 'githubUrl', e.target.value)}
                    />
                    <input
                      className="pfv-input"
                      placeholder="Live Demo URL"
                      value={proj.liveDemoUrl || ''}
                      onChange={(e) => handleUpdateProject(idx, 'liveDemoUrl', e.target.value)}
                    />
                  </div>
                  <textarea
                    className="pfv-textarea"
                    style={{ minHeight: '72px' }}
                    placeholder="Project description and measurable outcomes..."
                    value={proj.description || ''}
                    onChange={(e) => handleUpdateProject(idx, 'description', e.target.value)}
                  />
                </div>
              ))}

              <button type="button" className="pfv-btn-add" onClick={handleAddProject}>
                <Plus size={16} /> Add Project
              </button>
            </div>
          </section>

          {/* Education & Experience */}
          <section className="pfv-card glass-card">
            <div className="pfv-card-header">
              <div className="pfv-title-group">
                <span className="pfv-sec-num">5</span>
                <h2 className="pfv-sec-heading">Education & Experience</h2>
              </div>
            </div>

            <div className="pfv-stack">
              {(portfolio.education || []).map((edu, idx) => (
                <div key={edu.id || idx} className="pfv-repeat-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong style={{ fontSize: '0.86rem', color: 'var(--text-primary)' }}>Education #{idx + 1}</strong>
                    <button type="button" className="pfv-btn-danger" onClick={() => handleRemoveEducation(idx)}>
                      <Trash2 size={13} /> Remove
                    </button>
                  </div>
                  <div className="pfv-two-col-inputs">
                    <input
                      className="pfv-input"
                      placeholder="College / University"
                      value={edu.collegeName || ''}
                      onChange={(e) => handleUpdateEducation(idx, 'collegeName', e.target.value)}
                    />
                    <input
                      className="pfv-input"
                      placeholder="Degree & Branch"
                      value={edu.degreeBranch || ''}
                      onChange={(e) => handleUpdateEducation(idx, 'degreeBranch', e.target.value)}
                    />
                    <input
                      className="pfv-input"
                      placeholder="Graduation Year"
                      value={edu.graduationYear || ''}
                      onChange={(e) => handleUpdateEducation(idx, 'graduationYear', e.target.value)}
                    />
                    <input
                      className="pfv-input"
                      placeholder="CGPA / Percentage"
                      value={edu.cgpa || ''}
                      onChange={(e) => handleUpdateEducation(idx, 'cgpa', e.target.value)}
                    />
                  </div>
                </div>
              ))}
              <button type="button" className="pfv-btn-add" onClick={handleAddEducation}>
                <Plus size={16} /> Add Education
              </button>

              {(portfolio.experience || []).map((exp, idx) => (
                <div key={exp.id || idx} className="pfv-repeat-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong style={{ fontSize: '0.86rem', color: 'var(--text-primary)' }}>Experience #{idx + 1}</strong>
                    <button type="button" className="pfv-btn-danger" onClick={() => handleRemoveExperience(idx)}>
                      <Trash2 size={13} /> Remove
                    </button>
                  </div>
                  <div className="pfv-two-col-inputs">
                    <input
                      className="pfv-input"
                      placeholder="Company Name"
                      value={exp.companyName || ''}
                      onChange={(e) => handleUpdateExperience(idx, 'companyName', e.target.value)}
                    />
                    <input
                      className="pfv-input"
                      placeholder="Job Title / Internship"
                      value={exp.jobTitle || ''}
                      onChange={(e) => handleUpdateExperience(idx, 'jobTitle', e.target.value)}
                    />
                    <input
                      className="pfv-input"
                      placeholder="Duration (e.g. May 2024 - Aug 2024)"
                      value={exp.duration || ''}
                      onChange={(e) => handleUpdateExperience(idx, 'duration', e.target.value)}
                    />
                  </div>
                  <textarea
                    className="pfv-textarea"
                    style={{ minHeight: '68px' }}
                    placeholder="Key responsibilities and impact..."
                    value={exp.responsibilities || ''}
                    onChange={(e) => handleUpdateExperience(idx, 'responsibilities', e.target.value)}
                  />
                </div>
              ))}
              <button type="button" className="pfv-btn-add" onClick={handleAddExperience}>
                <Plus size={16} /> Add Experience
              </button>

              {(portfolio.certifications || []).map((cert, idx) => (
                <div key={cert.id || idx} className="pfv-repeat-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong style={{ fontSize: '0.86rem', color: 'var(--text-primary)' }}>Certification #{idx + 1}</strong>
                    <button type="button" className="pfv-btn-danger" onClick={() => handleRemoveCertification(idx)}>
                      <Trash2 size={13} /> Remove
                    </button>
                  </div>
                  <div className="pfv-two-col-inputs">
                    <input
                      className="pfv-input"
                      placeholder="Certification Title"
                      value={cert.title || ''}
                      onChange={(e) => handleUpdateCertification(idx, 'title', e.target.value)}
                    />
                    <input
                      className="pfv-input"
                      placeholder="Issuing Organization"
                      value={cert.issuer || ''}
                      onChange={(e) => handleUpdateCertification(idx, 'issuer', e.target.value)}
                    />
                    <input
                      className="pfv-input"
                      placeholder="Year"
                      value={cert.year || ''}
                      onChange={(e) => handleUpdateCertification(idx, 'year', e.target.value)}
                    />
                  </div>
                </div>
              ))}
              <button type="button" className="pfv-btn-add" onClick={handleAddCertification}>
                <Plus size={16} /> Add Certification
              </button>
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN: LIVE CUSTOMIZED TEMPLATE PREVIEW */}
        <aside className="pfv-creator-preview-sticky">
          <section className="pfv-card glass-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <h2 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                  Live Template Preview
                </h2>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  Updates automatically with your actual info & customizations
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <button type="button" className="pfv-btn-secondary" onClick={onDownload}>
                  <Download size={14} /> HTML
                </button>
                <button type="button" className="pfv-btn-secondary" onClick={onPublish}>
                  <Globe size={14} /> Publish
                </button>
              </div>
            </div>

            <div className="pfv-fullpreview-frame" style={{ maxHeight: '72vh', overflowY: 'auto' }}>
              <PortfolioTemplateRenderer
                templateId={portfolio.templateId}
                portfolioData={portfolio}
                customization={customization}
                useSampleFallback
              />
            </div>

            <button
              type="button"
              className="btn-orange-gradient pfv-btn-primary"
              style={{ width: '100%' }}
              onClick={onGenerateFullPreview}
            >
              <ExternalLink size={16} />
              <span>Generate & Open Full-Screen Portfolio</span>
            </button>
          </section>
        </aside>
      </div>
    </div>
  );
}

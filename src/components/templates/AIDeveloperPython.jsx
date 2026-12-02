import React from 'react';
import { 
  Code, Star, Briefcase, GraduationCap, Award, Cpu, 
  Terminal, Sparkles, Globe, Mail, Phone, MapPin, Zap, ExternalLink 
} from 'lucide-react';
import './Templates.css';

export default function AIDeveloperPython({ data = {}, activeSection = '', onSelectSection, isThumbnail = false }) {
  const heading = data.heading || {};
  const summary = data.summary || '';
  const skills1 = data.skillsColumn1 || [];
  const skills2 = data.skillsColumn2 || [];
  const academics = data.academics || [];
  const projects = data.projects || [];
  const experience = data.experience || [];
  const achievements = data.achievements || [];
  const certifications = data.certifications || [];

  const handleSectionClick = (secId) => {
    if (onSelectSection && !isThumbnail) {
      onSelectSection(secId);
    }
  };

  const getSectionClass = (secId) => {
    return `template-section-block ${!isThumbnail ? 'clickable' : ''} ${activeSection === secId ? 'editing' : ''}`;
  };

  const allSkills = [...skills1, ...skills2].filter(s => s && s.trim() !== '');
  
  // Categorize or default AI/Python skills
  const aiSkills = allSkills.length > 0 ? allSkills : [
    'Python 3.12', 'PyTorch', 'TensorFlow', 'LLMs & RAG', 'FastAPI', 
    'Transformers', 'Deep Learning', 'React', 'Docker', 'PostgreSQL', 'Git'
  ];

  const fullName = heading.fullName || `${heading.firstName || ''} ${heading.surname || ''}`.trim() || 'REDOYANUL HAQUE';
  const roleTitle = heading.role || heading.title || 'AI Developer | Python Engineer';

  return (
    <div className={`template-sheet-base tmpl-ai-dev-sheet ${isThumbnail ? 'thumbnail-size' : 'full-size'}`}>
      <style>{`
        .tmpl-ai-dev-sheet {
          background: #ffffff;
          color: #0f172a;
          font-family: 'Inter', -apple-system, sans-serif;
          position: relative;
        }
        .tmpl-ai-dev-header {
          background: linear-gradient(135deg, #07090e 0%, #0f172a 100%);
          color: #f8fafc;
          border-radius: 8px;
          padding: 22px 26px;
          position: relative;
          border-bottom: 3px solid #00ffa3;
          margin-bottom: 20px;
        }
        .tmpl-ai-badge-row {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 8px;
        }
        .tmpl-ai-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 3px 10px;
          border-radius: 20px;
          background: rgba(0, 255, 163, 0.12);
          border: 1px solid rgba(0, 255, 163, 0.4);
          color: #00ffa3;
          font-family: 'Courier New', monospace;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.5px;
        }
        .tmpl-ai-name {
          font-size: 1.85rem;
          font-weight: 800;
          letter-spacing: -0.5px;
          margin: 0 0 4px 0;
          color: #ffffff;
        }
        .tmpl-ai-title {
          font-size: 1.05rem;
          font-weight: 600;
          color: #38bdf8;
          font-family: 'Courier New', monospace;
          margin-bottom: 12px;
        }
        .tmpl-ai-contacts {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          font-size: 0.78rem;
          color: #cbd5e1;
        }
        .tmpl-ai-contacts span {
          display: inline-flex;
          align-items: center;
          gap: 5px;
        }
        .tmpl-ai-section-title {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.92rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: #0f172a;
          border-bottom: 2px solid #e2e8f0;
          padding-bottom: 6px;
          margin-bottom: 12px;
        }
        .tmpl-ai-section-title svg {
          color: #0284c7;
        }
        .tmpl-ai-summary-box {
          background: #f8fafc;
          border-left: 3px solid #00ffa3;
          padding: 10px 14px;
          border-radius: 0 6px 6px 0;
          font-size: 0.84rem;
          line-height: 1.6;
          color: #334155;
          margin-bottom: 18px;
        }
        .tmpl-ai-skills-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          margin-bottom: 18px;
        }
        .tmpl-ai-skill-pill {
          padding: 4px 10px;
          border-radius: 6px;
          background: #f0fdf4;
          border: 1px solid #bbf7d0;
          color: #166534;
          font-size: 0.76rem;
          font-weight: 600;
          font-family: 'Courier New', monospace;
        }
        .tmpl-ai-proj-card {
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 12px 14px;
          background: #ffffff;
          margin-bottom: 10px;
          transition: all 0.2s ease;
        }
        .tmpl-ai-proj-header {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          margin-bottom: 4px;
        }
        .tmpl-ai-proj-name {
          font-weight: 700;
          font-size: 0.92rem;
          color: #0f172a;
        }
        .tmpl-ai-proj-date {
          font-size: 0.74rem;
          color: #64748b;
          font-family: 'Courier New', monospace;
        }
        .tmpl-ai-proj-stack {
          display: inline-block;
          font-size: 0.72rem;
          font-weight: 600;
          color: #0284c7;
          background: #f0f9ff;
          padding: 2px 8px;
          border-radius: 4px;
          margin-bottom: 6px;
        }
        .tmpl-ai-proj-desc {
          font-size: 0.8rem;
          color: #475569;
          line-height: 1.5;
          margin: 0;
        }
        .tmpl-ai-exp-row {
          margin-bottom: 14px;
        }
        .tmpl-ai-exp-top {
          display: flex;
          justify-content: space-between;
          font-weight: 700;
          font-size: 0.9rem;
          color: #0f172a;
        }
        .tmpl-ai-exp-company {
          font-size: 0.8rem;
          color: #0284c7;
          font-weight: 600;
          margin-bottom: 4px;
        }
        .tmpl-ai-exp-desc {
          font-size: 0.8rem;
          color: #475569;
          line-height: 1.5;
        }
        .tmpl-ai-edu-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.82rem;
          margin-bottom: 8px;
        }
      `}</style>

      {/* Header Banner */}
      <div 
        className={getSectionClass('heading')}
        onClick={() => handleSectionClick('heading')}
      >
        <div className="tmpl-ai-dev-header">
          <div className="tmpl-ai-badge-row">
            <span className="tmpl-ai-badge">
              <Sparkles size={12} /> REDOYANUL HAQUE STYLE • AI & PYTHON
            </span>
          </div>

          <h1 className="tmpl-ai-name">{fullName}</h1>
          <div className="tmpl-ai-title">{roleTitle}</div>

          <div className="tmpl-ai-contacts">
            {heading.email && <span><Mail size={13} /> {heading.email}</span>}
            {heading.phone && <span><Phone size={13} /> {heading.phone}</span>}
            {heading.location && <span><MapPin size={13} /> {heading.location}</span>}
            <span><Globe size={13} /> redoyanulhaque.me / portfolio</span>
          </div>
        </div>
      </div>

      {/* Summary */}
      {summary.trim() !== '' && (
        <div 
          className={getSectionClass('summary')}
          onClick={() => handleSectionClick('summary')}
        >
          <div className="tmpl-ai-section-title">
            <Terminal size={16} /> Professional Statement
          </div>
          <div className="tmpl-ai-summary-box">
            {summary}
          </div>
        </div>
      )}

      {/* Skills Matrix */}
      {aiSkills.length > 0 && (
        <div 
          className={getSectionClass('skills')}
          onClick={() => handleSectionClick('skills')}
        >
          <div className="tmpl-ai-section-title">
            <Cpu size={16} /> AI, Machine Learning & Python Stack
          </div>
          <div className="tmpl-ai-skills-grid">
            {aiSkills.map((skill, idx) => (
              <span key={idx} className="tmpl-ai-skill-pill">
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div 
          className={getSectionClass('experience')}
          onClick={() => handleSectionClick('experience')}
        >
          <div className="tmpl-ai-section-title">
            <Briefcase size={16} /> Engineering Experience
          </div>
          {experience.map((exp, idx) => (
            <div key={exp.id || idx} className="tmpl-ai-exp-row">
              <div className="tmpl-ai-exp-top">
                <span>{exp.role || 'Software Engineer'}</span>
                <span style={{ fontSize: '0.75rem', color: '#64748b' }}>{exp.duration || '2024 - Present'}</span>
              </div>
              <div className="tmpl-ai-exp-company">{exp.employer || exp.company || 'Tech Solutions'}</div>
              {Array.isArray(exp.details) ? (
                <ul className="tmpl-ai-exp-desc" style={{ margin: '4px 0 0', paddingLeft: '18px' }}>
                  {exp.details.filter(Boolean).map((line, lineIdx) => (
                    <li key={lineIdx} style={{ marginBottom: '2px' }}>{line}</li>
                  ))}
                </ul>
              ) : (
                <p className="tmpl-ai-exp-desc">{exp.details || exp.desc}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Featured AI & Software Projects */}
      {projects.length > 0 && (
        <div 
          className={getSectionClass('projects')}
          onClick={() => handleSectionClick('projects')}
        >
          <div className="tmpl-ai-section-title">
            <Code size={16} /> Featured AI & Python Projects
          </div>
          {projects.map((proj, idx) => (
            <div key={proj.id || idx} className="tmpl-ai-proj-card">
              <div className="tmpl-ai-proj-header">
                <span className="tmpl-ai-proj-name">{proj.title}</span>
                {proj.duration && <span className="tmpl-ai-proj-date">{proj.duration}</span>}
              </div>
              {proj.subtitle && <div className="tmpl-ai-proj-stack">{proj.subtitle}</div>}
              <p className="tmpl-ai-proj-desc">{proj.description || proj.details || proj.desc}</p>
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {academics.length > 0 && (
        <div 
          className={getSectionClass('academics')}
          onClick={() => handleSectionClick('academics')}
        >
          <div className="tmpl-ai-section-title">
            <GraduationCap size={16} /> Education & Academic Background
          </div>
          {academics.map((edu, idx) => (
            <div key={edu.id || idx} className="tmpl-ai-edu-row">
              <div>
                <strong>{edu.course || edu.degree}</strong> &nbsp;—&nbsp; {edu.institute || edu.institution}
              </div>
              <span style={{ color: '#64748b' }}>{edu.year || edu.duration}</span>
            </div>
          ))}
        </div>
      )}

      {/* Achievements / Certifications */}
      {achievements.length > 0 && (
        <div 
          className={getSectionClass('achievements')}
          onClick={() => handleSectionClick('achievements')}
        >
          <div className="tmpl-ai-section-title">
            <Award size={16} /> Honors & Milestones
          </div>
          <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '0.8rem', color: '#475569' }}>
            {achievements.map((ach, idx) => (
              <li key={idx} style={{ marginBottom: '4px' }}>
                {typeof ach === 'string' ? ach : ach.title || ach.desc}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

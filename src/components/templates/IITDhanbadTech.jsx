import React from 'react';
import './Templates.css';

export default function IITDhanbadTech({ data = {}, activeSection = '', onSelectSection, isThumbnail = false }) {
  const heading = data.heading || {};
  const summary = data.summary || '';
  const skills1 = data.skillsColumn1 || [];
  const skills2 = data.skillsColumn2 || [];
  const academics = data.academics || [];
  const projects = data.projects || [];
  const hobbies = data.hobbies || [];
  const fieldOfInterest = data.fieldOfInterest || [];
  const languages = data.languages || [];
  const experience = data.experience || [];
  const achievements = data.achievements || [];
  const extracurricular = data.extracurricular || [];
  const certifications = data.certifications || [];

  const handleSectionClick = (secId) => {
    if (onSelectSection && !isThumbnail) {
      onSelectSection(secId);
    }
  };

  const getSectionClass = (secId) => {
    return `template-section-block ${!isThumbnail ? 'clickable' : ''} ${activeSection === secId ? 'editing' : ''}`;
  };

  const fullName = heading.fullName || `${heading.firstName || ''} ${heading.surname || ''}`.trim() || 'First Last';

  return (
    <div className={`template-sheet-base tmpl-iit-dhanbad-tech ${isThumbnail ? 'thumbnail-size' : 'full-size'}`}>
      {/* Header */}
      <div 
        className={getSectionClass('heading')}
        onClick={() => handleSectionClick('heading')}
      >
        <div className="idt-header-flex">
          <div className="idt-header-left">
            <h1 className="idt-name">{fullName}</h1>
            <div className="idt-adm-no">Adm. No. 22JEXXXX</div>
            <div className="idt-contact-row">
              {heading.phone && <span>📞 +{heading.phone.startsWith('+') ? heading.phone.slice(1) : heading.phone}</span>}
              {heading.email && <span>✉️ {heading.email}</span>}
              <span>💼 linkedin.com/in/firstlast</span>
              <span>🐙 github.com/firstlast</span>
              <span>🌐 portfolio-link.com</span>
            </div>
          </div>
          <div className="idt-header-right">
            <div className="idt-seal-placeholder">
              <span>IIT</span>
            </div>
          </div>
        </div>
      </div>

      {/* Summary */}
      {summary.trim() !== '' && (
        <div 
          className={getSectionClass('summary')}
          onClick={() => handleSectionClick('summary')}
        >
          <h2 className="idt-section-title">Summary</h2>
          <hr className="idt-section-rule" />
          <p className="idt-body-text">{summary}</p>
        </div>
      )}

      {/* Education */}
      {academics.length > 0 && (
        <div 
          className={getSectionClass('academics')}
          onClick={() => handleSectionClick('academics')}
        >
          <h2 className="idt-section-title">Education</h2>
          <hr className="idt-section-rule" />
          {academics.map((edu, idx) => (
            <div key={edu.id || idx} className="idt-item-block">
              <div className="idt-row">
                <strong className="idt-bold">{edu.institution}</strong>
                <span className="idt-meta">Expected {edu.duration || 'May 2026'}</span>
              </div>
              <div className="idt-row idt-italic">
                <span>{edu.degree} (GPA: 4.00 / 4.00)</span>
                <span>{edu.location || 'City, State'}</span>
              </div>
              {fieldOfInterest.length > 0 && (
                <div className="idt-bullet">• <strong>Relevant Coursework:</strong> {fieldOfInterest.join(', ')}</div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div 
          className={getSectionClass('experience')}
          onClick={() => handleSectionClick('experience')}
        >
          <h2 className="idt-section-title">Experience</h2>
          <hr className="idt-section-rule" />
          {experience.map((exp, idx) => (
            <div key={exp.id || idx} className="idt-item-block">
              <div className="idt-row">
                <strong className="idt-bold">{exp.company}</strong>
                <span className="idt-meta">{exp.duration || 'Jan 2025 – Present'}</span>
              </div>
              <div className="idt-row idt-italic">
                <span>{exp.role}</span>
                <span>{heading.location || 'City, State'}</span>
              </div>
              {exp.details && exp.details.map((d, i) => (
                <div key={i} className="idt-bullet">• {d}</div>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div 
          className={getSectionClass('projects')}
          onClick={() => handleSectionClick('projects')}
        >
          <h2 className="idt-section-title">Projects</h2>
          <hr className="idt-section-rule" />
          {projects.map((proj, idx) => (
            <div key={proj.id || idx} className="idt-item-block">
              <div className="idt-row">
                <span><strong className="idt-bold">{proj.title}</strong> {proj.subtitle && <span className="idt-italic">| {proj.subtitle}</span>}</span>
                <span className="idt-meta">{proj.duration || '2025'}</span>
              </div>
              {proj.description && <div className="idt-bullet">• {proj.description}</div>}
            </div>
          ))}
        </div>
      )}

      {/* Technical Skills */}
      {(skills1.length > 0 || skills2.length > 0) && (
        <div 
          className={getSectionClass('skills')}
          onClick={() => handleSectionClick('skills')}
        >
          <h2 className="idt-section-title">Technical Skills</h2>
          <hr className="idt-section-rule" />
          {skills1.length > 0 && <div className="idt-skill-line"><strong>Languages:</strong> {skills1.join(', ')}</div>}
          {skills2.length > 0 && <div className="idt-skill-line"><strong>Technologies:</strong> {skills2.join(', ')}</div>}
          {languages.length > 0 && <div className="idt-skill-line"><strong>Languages Known:</strong> {languages.join(', ')}</div>}
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <div 
          className={getSectionClass('certifications')}
          onClick={() => handleSectionClick('certifications')}
        >
          <h2 className="idt-section-title">Certifications</h2>
          <hr className="idt-section-rule" />
          {certifications.map((c, i) => (
            <div key={i} className="idt-bullet">
              • <strong>{c.title}</strong> {c.issuer ? `— ${c.issuer}` : ''} {c.date ? `(${c.date})` : ''}
            </div>
          ))}
        </div>
      )}

      {/* Achievements & Social Engagements */}
      {(achievements.length > 0 || extracurricular.length > 0) && (
        <div 
          className={getSectionClass('achievements')}
          onClick={() => handleSectionClick('achievements')}
        >
          <h2 className="idt-section-title">Achievements & Social Engagements</h2>
          <hr className="idt-section-rule" />
          {achievements.map((ach, i) => (
            <div key={i} className="idt-bullet">• {typeof ach === 'string' ? ach : (ach.title || JSON.stringify(ach))}</div>
          ))}
          {extracurricular.map((act, i) => (
            <div key={i} className="idt-bullet">• <strong>Engagement:</strong> {typeof act === 'string' ? act : (act.title || JSON.stringify(act))}</div>
          ))}
        </div>
      )}

      {/* Hobbies & Interests */}
      {hobbies.length > 0 && (
        <div 
          className={getSectionClass('hobbies')}
          onClick={() => handleSectionClick('hobbies')}
        >
          <h2 className="idt-section-title">Hobbies & Interests</h2>
          <hr className="idt-section-rule" />
          <div className="idt-body-text">
            {hobbies.map(h => typeof h === 'string' ? h : (h.name || JSON.stringify(h))).join(', ')}
          </div>
        </div>
      )}

      {/* Field of Interest */}
      {fieldOfInterest.length > 0 && (
        <div 
          className={getSectionClass('fieldOfInterest')}
          onClick={() => handleSectionClick('fieldOfInterest')}
        >
          <h2 className="idt-section-title">Fields of Interest</h2>
          <hr className="idt-section-rule" />
          <div className="idt-body-text">
            {fieldOfInterest.map(f => typeof f === 'string' ? f : (f.name || JSON.stringify(f))).join(', ')}
          </div>
        </div>
      )}
    </div>
  );
}

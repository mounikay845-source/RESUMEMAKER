import React from 'react';
import './Templates.css';

export default function LaTeXAcademicSerif({ data = {}, activeSection = '', onSelectSection, isThumbnail = false }) {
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

  const fullName = heading.fullName || `${heading.firstName || ''} ${heading.surname || ''}`.trim() || 'LOREN IPSUM';

  return (
    <div className={`template-sheet-base tmpl-latex-academic-serif ${isThumbnail ? 'thumbnail-size' : 'full-size'}`}>
      {/* Header */}
      <div 
        className={getSectionClass('heading')}
        onClick={() => handleSectionClick('heading')}
      >
        <div className="las-header">
          <h1 className="las-name">{fullName.toUpperCase()}</h1>
          <div className="las-contact-row">
            {heading.phone && <span>📞 +{heading.phone.startsWith('+') ? heading.phone.slice(1) : heading.phone}</span>}
            {heading.email && <span>✉️ {heading.email}</span>}
            {heading.location && <span>📍 {heading.location}</span>}
            <span>🌐 portfolio.com</span>
            <span>💼 linkedin.com/in/profile</span>
            <span>🐙 github.com/username</span>
          </div>
          <hr className="las-header-rule" />
        </div>
      </div>

      {/* Career Summary */}
      {summary.trim() !== '' && (
        <div 
          className={getSectionClass('summary')}
          onClick={() => handleSectionClick('summary')}
        >
          <div className="las-section-header">
            <h2>Career summary so far</h2>
            <hr />
          </div>
          <p className="las-body-text">{summary}</p>
        </div>
      )}

      {/* Education */}
      {academics.length > 0 && (
        <div 
          className={getSectionClass('academics')}
          onClick={() => handleSectionClick('academics')}
        >
          <div className="las-section-header">
            <h2>Education</h2>
            <hr />
          </div>
          {academics.map((edu, idx) => (
            <div key={edu.id || idx} className="las-item-block">
              <div className="las-row">
                <strong className="las-item-bold">{edu.institution}</strong>
                <span className="las-item-date">{edu.duration || 'Jul 2001 – Jul 2001'}</span>
              </div>
              <div className="las-row las-italic">
                <span>{edu.degree}</span>
                {edu.location && <span>{edu.location}</span>}
              </div>
              {edu.details && edu.details.map((d, i) => (
                <div key={i} className="las-bullet">• {d}</div>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* Achievements */}
      {achievements.length > 0 && (
        <div 
          className={getSectionClass('achievements')}
          onClick={() => handleSectionClick('achievements')}
        >
          <div className="las-section-header">
            <h2>Achievements & Honors</h2>
            <hr />
          </div>
          {achievements.map((ach, i) => (
            <div key={i} className="las-bullet">• {typeof ach === 'string' ? ach : (ach.title || JSON.stringify(ach))}</div>
          ))}
        </div>
      )}

      {/* Extracurricular Activities */}
      {extracurricular.length > 0 && (
        <div 
          className={getSectionClass('extracurricular')}
          onClick={() => handleSectionClick('extracurricular')}
        >
          <div className="las-section-header">
            <h2>Extracurricular Activities</h2>
            <hr />
          </div>
          {extracurricular.map((act, i) => (
            <div key={i} className="las-bullet">• {typeof act === 'string' ? act : (act.title || JSON.stringify(act))}</div>
          ))}
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div 
          className={getSectionClass('experience')}
          onClick={() => handleSectionClick('experience')}
        >
          <div className="las-section-header">
            <h2>Experience</h2>
            <hr />
          </div>
          {experience.map((exp, idx) => (
            <div key={exp.id || idx} className="las-item-block">
              <div className="las-row">
                <strong className="las-item-bold">{exp.role}</strong>
                <span className="las-item-date">{exp.duration || 'Nov 2025 – Present'}</span>
              </div>
              <div className="las-row las-italic">
                <span>{exp.company}</span>
                {heading.location && <span>{heading.location}</span>}
              </div>
              {exp.details && exp.details.map((d, i) => (
                <div key={i} className="las-bullet">• {d}</div>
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
          <div className="las-section-header">
            <h2>Projects & Internships</h2>
            <hr />
          </div>
          {projects.map((proj, idx) => (
            <div key={proj.id || idx} className="las-item-block">
              <div className="las-row">
                <strong className="las-item-bold">{proj.title}</strong>
                <span className="las-item-date">{proj.duration || 'Project'}</span>
              </div>
              {proj.subtitle && <div className="las-italic">{proj.subtitle}</div>}
              {proj.description && <div className="las-bullet">• {proj.description}</div>}
            </div>
          ))}
        </div>
      )}

      {/* Skills & Certifications */}
      {(skills1.length > 0 || skills2.length > 0 || certifications.length > 0 || languages.length > 0) && (
        <div 
          className={getSectionClass('skills')}
          onClick={() => handleSectionClick('skills')}
        >
          <div className="las-section-header">
            <h2>Skills, Languages & Certifications</h2>
            <hr />
          </div>
          {skills1.length > 0 && <div className="las-bullet">• <strong>Core Skills:</strong> {skills1.join(', ')}</div>}
          {skills2.length > 0 && <div className="las-bullet">• <strong>Tools & Software:</strong> {skills2.join(', ')}</div>}
          {languages.length > 0 && <div className="las-bullet">• <strong>Languages:</strong> {languages.map(l => typeof l === 'string' ? l : (l.language || l.name || JSON.stringify(l))).join(', ')}</div>}
          {certifications.map((c, i) => (
            <div key={i} className="las-bullet">• <strong>Certification:</strong> {c.title} {c.issuer ? `(${c.issuer})` : ''}</div>
          ))}
        </div>
      )}

      {/* Hobbies & Fields of Interest */}
      {(hobbies.length > 0 || fieldOfInterest.length > 0) && (
        <div 
          className={getSectionClass('hobbies')}
          onClick={() => handleSectionClick('hobbies')}
        >
          <div className="las-section-header">
            <h2>Interests & Hobbies</h2>
            <hr />
          </div>
          {hobbies.length > 0 && (
            <div className="las-bullet">• <strong>Hobbies:</strong> {hobbies.map(h => typeof h === 'string' ? h : (h.name || JSON.stringify(h))).join(', ')}</div>
          )}
          {fieldOfInterest.length > 0 && (
            <div className="las-bullet">• <strong>Fields of Interest:</strong> {fieldOfInterest.map(f => typeof f === 'string' ? f : (f.name || JSON.stringify(f))).join(', ')}</div>
          )}
        </div>
      )}
    </div>
  );
}

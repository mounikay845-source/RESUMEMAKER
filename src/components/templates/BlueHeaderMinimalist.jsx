import React from 'react';
import './Templates.css';

export default function BlueHeaderMinimalist({ data = {}, activeSection = '', onSelectSection, isThumbnail = false }) {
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

  const fullName = heading.fullName || `${heading.firstName || ''} ${heading.surname || ''}`.trim() || 'JOHN SMITH';

  return (
    <div className={`template-sheet-base tmpl-blue-header-minimalist ${isThumbnail ? 'thumbnail-size' : 'full-size'}`}>
      {/* Centered Blue Header */}
      <div 
        className={getSectionClass('heading')}
        onClick={() => handleSectionClick('heading')}
      >
        <div className="bhm-header">
          <h1 className="bhm-name">{fullName.toUpperCase()}</h1>
          <div className="bhm-contact-row">
            {heading.location && <span>📍 {heading.location}</span>}
            {heading.phone && <span> | 📞 {heading.phone}</span>}
            {heading.email && <span> | ✉️ {heading.email}</span>}
            <span> | 💼 linkedin.com</span>
            <span> | 🌐 portfolio.com</span>
          </div>
        </div>
      </div>

      {/* Summary */}
      {summary.trim() !== '' && (
        <div 
          className={getSectionClass('summary')}
          onClick={() => handleSectionClick('summary')}
        >
          <div className="bhm-section-title">SUMMARY</div>
          <hr className="bhm-rule" />
          <p className="bhm-body-text">{summary}</p>
        </div>
      )}

      {/* WORK EXPERIENCE */}
      {experience.length > 0 && (
        <div 
          className={getSectionClass('experience')}
          onClick={() => handleSectionClick('experience')}
        >
          <div className="bhm-section-title">WORK EXPERIENCE</div>
          <hr className="bhm-rule" />
          {experience.map((exp, idx) => (
            <div key={exp.id || idx} className="bhm-item">
              <div className="bhm-row">
                <strong className="bhm-title">{exp.role}</strong>
                <span className="bhm-date">{exp.duration || '2022 – Present'}</span>
              </div>
              <div className="bhm-row bhm-sub-row">
                <span>{exp.company}</span>
                <span>{heading.location || 'Location'}</span>
              </div>
              {exp.details && exp.details.map((d, i) => (
                <div key={i} className="bhm-bullet">– {d}</div>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* PROJECTS */}
      {projects.length > 0 && (
        <div 
          className={getSectionClass('projects')}
          onClick={() => handleSectionClick('projects')}
        >
          <div className="bhm-section-title">PROJECTS</div>
          <hr className="bhm-rule" />
          {projects.map((proj, idx) => (
            <div key={proj.id || idx} className="bhm-item">
              <div className="bhm-row">
                <strong className="bhm-title">{proj.title}</strong>
                {proj.duration && <span className="bhm-date">{proj.duration}</span>}
              </div>
              {proj.subtitle && <div className="bhm-row bhm-sub-row"><span>{proj.subtitle}</span></div>}
              {proj.description && <div className="bhm-body-text">{proj.description}</div>}
            </div>
          ))}
        </div>
      )}

      {/* CERTIFICATIONS */}
      {certifications.length > 0 && (
        <div 
          className={getSectionClass('certifications')}
          onClick={() => handleSectionClick('certifications')}
        >
          <div className="bhm-section-title">CERTIFICATIONS</div>
          <hr className="bhm-rule" />
          {certifications.map((cert, i) => (
            <div key={i} className="bhm-row bhm-item">
              <strong>{cert.title} | {cert.issuer}</strong>
              <span className="bhm-date">{cert.date || ''}</span>
            </div>
          ))}
        </div>
      )}

      {/* ACHIEVEMENTS */}
      {achievements.length > 0 && (
        <div 
          className={getSectionClass('achievements')}
          onClick={() => handleSectionClick('achievements')}
        >
          <div className="bhm-section-title">KEY ACHIEVEMENTS</div>
          <hr className="bhm-rule" />
          {achievements.map((ach, i) => (
            <div key={i} className="bhm-bullet">– {ach}</div>
          ))}
        </div>
      )}

      {/* EXTRACURRICULAR */}
      {extracurricular.length > 0 && (
        <div 
          className={getSectionClass('extracurricular')}
          onClick={() => handleSectionClick('extracurricular')}
        >
          <div className="bhm-section-title">EXTRACURRICULAR ACTIVITIES</div>
          <hr className="bhm-rule" />
          {extracurricular.map((act, i) => (
            <div key={i} className="bhm-bullet">– {act}</div>
          ))}
        </div>
      )}

      {/* EDUCATION */}
      {academics.length > 0 && (
        <div 
          className={getSectionClass('academics')}
          onClick={() => handleSectionClick('academics')}
        >
          <div className="bhm-section-title">EDUCATION</div>
          <hr className="bhm-rule" />
          {academics.map((edu, idx) => (
            <div key={edu.id || idx} className="bhm-item">
              <div className="bhm-row">
                <strong className="bhm-title">{edu.institution}</strong>
                <span className="bhm-date">{edu.duration || ''}</span>
              </div>
              <div className="bhm-row bhm-sub-row">
                <span>{edu.degree}</span>
                <span>{edu.location || ''}</span>
              </div>
              {edu.details && edu.details.map((d, i) => (
                <div key={i} className="bhm-bullet">– {d}</div>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* SKILLS */}
      {(skills1.length > 0 || skills2.length > 0) && (
        <div 
          className={getSectionClass('skills')}
          onClick={() => handleSectionClick('skills')}
        >
          <div className="bhm-section-title">SKILLS</div>
          <hr className="bhm-rule" />
          <div className="bhm-skills-grid">
            {[...skills1, ...skills2].map((sk, i) => (
              <div key={i} className="bhm-skill-item">– {sk}</div>
            ))}
          </div>
        </div>
      )}

      {/* LANGUAGES, HOBBIES & INTERESTS */}
      {(languages.length > 0 || hobbies.length > 0 || fieldOfInterest.length > 0) && (
        <div 
          className={getSectionClass('hobbies')}
          onClick={() => handleSectionClick('hobbies')}
        >
          <div className="bhm-section-title">ADDITIONAL INFORMATION</div>
          <hr className="bhm-rule" />
          {languages.length > 0 && <div><strong>Languages:</strong> {languages.join(', ')}</div>}
          {fieldOfInterest.length > 0 && <div><strong>Fields of Interest:</strong> {fieldOfInterest.join(', ')}</div>}
          {hobbies.length > 0 && <div><strong>Hobbies & Interests:</strong> {hobbies.join(', ')}</div>}
        </div>
      )}
    </div>
  );
}

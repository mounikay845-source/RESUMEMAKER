import React from 'react';
import './Templates.css';

export default function ChevronSlateBanner({ data = {}, activeSection = '', onSelectSection, isThumbnail = false }) {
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

  const fullName = heading.fullName || `${heading.firstName || ''} ${heading.surname || ''}`.trim() || 'JOHN DOE';
  const allSkills = [...skills1, ...skills2].join(', ');

  return (
    <div className={`template-sheet-base tmpl-chevron-slate ${isThumbnail ? 'thumbnail-size' : 'full-size'}`}>
      {/* Header Banner */}
      <div 
        className={getSectionClass('heading')}
        onClick={() => handleSectionClick('heading')}
      >
        <div className="csb-top-meta">
          <span>{fullName}</span>
          <span> · </span>
          <span>📍 {heading.location || 'Prague, Czech Republic'}</span>
          <span> · </span>
          {heading.email && <span className="csb-cyan-box">✉️ {heading.email}</span>}
          {heading.phone && <span> · 📞 {heading.phone}</span>}
          <span> · 🌐 portfolio</span>
        </div>

        <div className="csb-main-banner">
          <h1>{fullName.toUpperCase()} | RESUME</h1>
        </div>
      </div>

      {/* Top Profile Summary Box */}
      <div className="csb-profile-grid">
        <div className="csb-meta-list">
          <div><strong className="csb-chevron">» Status:</strong> Developer at Tech Company, B.Tech CSE</div>
          {allSkills && <div><strong className="csb-chevron">» Skills:</strong> {allSkills}</div>}
          {hobbies.length > 0 && <div><strong className="csb-chevron">» Interests:</strong> {hobbies.join(', ')}</div>}
          {extracurricular.length > 0 && <div><strong className="csb-chevron">» Activities:</strong> {extracurricular.join(', ')}</div>}
        </div>
        <div className="csb-avatar-box">
          <div className="csb-avatar-placeholder" style={{ overflow: 'hidden' }}>
            {heading.photoUrl ? (
              <img src={heading.photoUrl} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <span>{heading.initials || fullName.slice(0, 2).toUpperCase()}</span>
            )}
          </div>
        </div>
      </div>

      {/* Summary */}
      {summary.trim() !== '' && (
        <div 
          className={getSectionClass('summary')}
          onClick={() => handleSectionClick('summary')}
        >
          <div className="csb-section-banner">
            <span className="csb-banner-chevron">»»»</span> Summary
          </div>
          <p className="csb-summary-text">{summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div 
          className={getSectionClass('experience')}
          onClick={() => handleSectionClick('experience')}
        >
          <div className="csb-section-banner">
            <span className="csb-banner-chevron">»»»</span> Experience
          </div>
          {experience.map((exp, i) => (
            <div key={exp.id || i} className="csb-timeline-item">
              <div className="csb-timeline-date">{exp.duration || "'16/01 - now"}</div>
              <div className="csb-timeline-content">
                <div className="csb-item-header">
                  <strong className="csb-item-role">{exp.role}</strong>
                  <span className="csb-item-company">{exp.company}</span>
                </div>
                {exp.details && exp.details.map((det, dIdx) => (
                  <div key={dIdx} className="csb-bullet">
                    <span className="csb-chevron">»</span> {det}
                  </div>
                ))}
              </div>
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
          <div className="csb-section-banner">
            <span className="csb-banner-chevron">»»»</span> Education
          </div>
          {academics.map((edu, i) => (
            <div key={edu.id || i} className="csb-timeline-item">
              <div className="csb-timeline-date">{edu.duration || '2022 - 2026'}</div>
              <div className="csb-timeline-content">
                <div className="csb-item-header">
                  <strong className="csb-item-role">{edu.degree}</strong>
                  <span className="csb-item-company">{edu.institution}</span>
                </div>
                {edu.details && edu.details.map((det, dIdx) => (
                  <div key={dIdx} className="csb-bullet">
                    <span className="csb-chevron">»</span> Thesis / Details: {det}
                  </div>
                ))}
              </div>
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
          <div className="csb-section-banner">
            <span className="csb-banner-chevron">»»»</span> Projects
          </div>
          {projects.map((proj, i) => (
            <div key={proj.id || i} className="csb-timeline-item">
              <div className="csb-timeline-date">{proj.duration || 'Project'}</div>
              <div className="csb-timeline-content">
                <div className="csb-item-header">
                  <strong className="csb-item-role">{proj.title}</strong>
                  {proj.subtitle && <span className="csb-item-company">{proj.subtitle}</span>}
                </div>
                {proj.description && (
                  <div className="csb-bullet">
                    <span className="csb-chevron">»</span> {proj.description}
                  </div>
                )}
                {proj.link && (
                  <div className="csb-bullet">
                    <span className="csb-chevron">»</span> Link: <span className="csb-cyan-box">{proj.link}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Achievements & Certifications */}
      {(achievements.length > 0 || certifications.length > 0) && (
        <div 
          className={getSectionClass('achievements')}
          onClick={() => handleSectionClick('achievements')}
        >
          <div className="csb-section-banner">
            <span className="csb-banner-chevron">»»»</span> Achievements & Certifications
          </div>
          {achievements.map((ach, i) => (
            <div key={i} className="csb-bullet">
              <span className="csb-chevron">»</span> {ach}
            </div>
          ))}
          {certifications.map((c, i) => (
            <div key={i} className="csb-bullet">
              <span className="csb-chevron">»</span> {c.title} - {c.issuer} ({c.date})
            </div>
          ))}
        </div>
      )}

      {/* Bottom Footer Banner */}
      <div className="csb-footer-banner">
        <span className="csb-cyan-box">💼 linkedin.com/in/john-doe</span>
        <span className="csb-cyan-box">🐙 github.com/john-doe</span>
        <span className="csb-cyan-box">🌐 portfolio.com</span>
      </div>
    </div>
  );
}

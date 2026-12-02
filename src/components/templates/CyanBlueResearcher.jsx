import React from 'react';
import './Templates.css';

export default function CyanBlueResearcher({ data = {}, activeSection = '', onSelectSection, isThumbnail = false }) {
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

  const fullName = heading.fullName || `${heading.firstName || ''} ${heading.surname || ''}`.trim() || 'Your Name';

  return (
    <div className={`template-sheet-base tmpl-cyan-blue-researcher ${isThumbnail ? 'thumbnail-size' : 'full-size'}`}>
      {/* Header */}
      <div 
        className={getSectionClass('heading')}
        onClick={() => handleSectionClick('heading')}
      >
        <div className="cbr-header">
          <h1 className="cbr-name">{fullName}</h1>
          <div className="cbr-contact-block">
            {heading.location && <div>📍 {heading.location}</div>}
            {heading.phone && <div>📞 Mobile: +{heading.phone.startsWith('+') ? heading.phone.slice(1) : heading.phone}</div>}
            {heading.email && <div>✉️ Email: {heading.email}</div>}
            <div>🌐 Portfolio: portfolio.com</div>
            <div>💼 LinkedIn: linkedin.com/in/profile</div>
            <div>🐙 GitHub: github.com/username</div>
          </div>
        </div>
      </div>

      {/* Personal Profile */}
      {summary.trim() !== '' && (
        <div 
          className={getSectionClass('summary')}
          onClick={() => handleSectionClick('summary')}
        >
          <h2 className="cbr-section-title">Personal Profile</h2>
          <p className="cbr-body-text">{summary}</p>
        </div>
      )}

      {/* Education */}
      {academics.length > 0 && (
        <div 
          className={getSectionClass('academics')}
          onClick={() => handleSectionClick('academics')}
        >
          <h2 className="cbr-section-title">Education</h2>
          {academics.map((edu, idx) => (
            <div key={edu.id || idx} className="cbr-item-block">
              <div className="cbr-cyan-heading">
                {edu.duration || '2024 – 2026'}: {edu.degree}
              </div>
              <div className="cbr-sub-line">{edu.institution}, {edu.location || 'Location'}</div>
              {edu.details && edu.details.map((d, i) => (
                <div key={i} className="cbr-detail-line"><strong>Note/Detail:</strong> {d}</div>
              ))}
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
          <h2 className="cbr-section-title">Experience</h2>
          {experience.map((exp, idx) => (
            <div key={exp.id || idx} className="cbr-item-block">
              <div className="cbr-cyan-heading">
                {exp.duration || 'May 2025 – Aug 2025'}: {exp.role}
              </div>
              <div className="cbr-sub-line">{exp.company}, {heading.location || 'Location'}</div>
              {exp.details && exp.details.map((d, i) => (
                <div key={i} className="cbr-bullet">• {d}</div>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* Academic Publications & Projects */}
      {projects.length > 0 && (
        <div 
          className={getSectionClass('projects')}
          onClick={() => handleSectionClick('projects')}
        >
          <h2 className="cbr-section-title">Academic Publications & Projects</h2>
          {projects.map((proj, idx) => (
            <div key={proj.id || idx} className="cbr-item-block">
              <div className="cbr-cyan-heading">
                {proj.title}
              </div>
              {proj.subtitle && <div className="cbr-author-line"><em>{proj.subtitle}</em></div>}
              {proj.description && <div className="cbr-bullet">• {proj.description}</div>}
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
          <h2 className="cbr-section-title">Key Achievements</h2>
          {achievements.map((ach, i) => (
            <div key={i} className="cbr-bullet">• {ach}</div>
          ))}
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <div 
          className={getSectionClass('certifications')}
          onClick={() => handleSectionClick('certifications')}
        >
          <h2 className="cbr-section-title">Certifications</h2>
          {certifications.map((c, i) => (
            <div key={i} className="cbr-bullet">• <strong>{c.title}</strong> {c.issuer ? `- ${c.issuer}` : ''} {c.date ? `(${c.date})` : ''}</div>
          ))}
        </div>
      )}

      {/* Extracurricular Activities */}
      {extracurricular.length > 0 && (
        <div 
          className={getSectionClass('extracurricular')}
          onClick={() => handleSectionClick('extracurricular')}
        >
          <h2 className="cbr-section-title">Extracurricular Activities</h2>
          {extracurricular.map((act, i) => (
            <div key={i} className="cbr-bullet">• {act}</div>
          ))}
        </div>
      )}

      {/* Skills & Research Interests */}
      {(skills1.length > 0 || skills2.length > 0 || fieldOfInterest.length > 0 || languages.length > 0 || hobbies.length > 0) && (
        <div 
          className={getSectionClass('skills')}
          onClick={() => handleSectionClick('skills')}
        >
          <h2 className="cbr-section-title">Key Research Interests & Skills</h2>
          {fieldOfInterest.length > 0 && (
            <div className="cbr-detail-line">
              <strong>Research Areas:</strong> {fieldOfInterest.join(', ')}
            </div>
          )}
          {skills1.length > 0 && (
            <div className="cbr-detail-line">
              <strong>Technical Stack:</strong> {skills1.join(', ')}
            </div>
          )}
          {skills2.length > 0 && (
            <div className="cbr-detail-line">
              <strong>Tools & Frameworks:</strong> {skills2.join(', ')}
            </div>
          )}
          {languages.length > 0 && (
            <div className="cbr-detail-line">
              <strong>Languages:</strong> {languages.join(', ')}
            </div>
          )}
          {hobbies.length > 0 && (
            <div className="cbr-detail-line">
              <strong>Hobbies & Interests:</strong> {hobbies.join(', ')}
            </div>
          )}
        </div>
      )}

      {/* Footer Page Counter */}
      <div className="cbr-footer-page">1</div>
    </div>
  );
}

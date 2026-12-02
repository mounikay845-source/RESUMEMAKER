import React from 'react';
import './Templates.css';

export default function SoftBlueAcademicPhoto({ data = {}, activeSection = '', onSelectSection, isThumbnail = false }) {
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

  const fullName = heading.fullName || `${heading.firstName || ''} ${heading.surname || ''}`.trim() || 'Ajith Raj Menon';

  return (
    <div className={`template-sheet-base tmpl-soft-blue-academic ${isThumbnail ? 'thumbnail-size' : 'full-size'}`}>
      {/* Top Header Flex */}
      <div 
        className={getSectionClass('heading')}
        onClick={() => handleSectionClick('heading')}
      >
        <div className="sba-header-flex">
          <div className="sba-photo-box">
            {heading.photoUrl ? (
              <img src={heading.photoUrl} alt="Profile" className="sba-photo-img" />
            ) : (
              <div className="sba-photo-placeholder">
                <span>{heading.initials || 'ARM'}</span>
              </div>
            )}
          </div>
          <div className="sba-header-info">
            <h1 className="sba-name">{fullName}</h1>
            <div className="sba-subtitle">{fieldOfInterest[0] || 'MEAN Stack Developer / Network Engineer'}</div>
          </div>
        </div>

        {summary.trim() !== '' && (
          <div className="sba-quote-box">
            “{summary}”
          </div>
        )}
      </div>

      {/* Work Experience */}
      {experience.length > 0 && (
        <div 
          className={getSectionClass('experience')}
          onClick={() => handleSectionClick('experience')}
        >
          <h2 className="sba-section-title"><span className="sba-blue-block">■</span> Work Experience</h2>
          {experience.map((exp, idx) => (
            <div key={exp.id || idx} className="sba-timeline-row">
              <div className="sba-date-col">{exp.duration || 'Aug 2024 - Present'}</div>
              <div className="sba-content-col">
                <strong className="sba-company-name">{exp.company}, </strong>
                <span className="sba-location">{heading.location || 'Location'}</span>
                <div className="sba-role-title">{exp.role}</div>
                {exp.details && exp.details.map((d, i) => (
                  <div key={i} className="sba-bullet">o {d}</div>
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
          <h2 className="sba-section-title"><span className="sba-blue-block">■</span> Featured Projects</h2>
          {projects.map((proj, idx) => (
            <div key={proj.id || idx} className="sba-timeline-row">
              <div className="sba-date-col">{proj.duration || 'Project'}</div>
              <div className="sba-content-col">
                <strong className="sba-company-name">{proj.title}</strong>
                {proj.subtitle && <div className="sba-role-title">{proj.subtitle}</div>}
                {proj.description && <div className="sba-bullet">o {proj.description}</div>}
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
          <h2 className="sba-section-title"><span className="sba-blue-block">■</span> Education</h2>
          {academics.map((edu, idx) => (
            <div key={edu.id || idx} className="sba-timeline-row">
              <div className="sba-date-col">{edu.duration || '2022 - 2026'}</div>
              <div className="sba-content-col">
                <strong className="sba-company-name">{edu.degree}, </strong>
                <span className="sba-location">{edu.institution}</span>
              </div>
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
          <h2 className="sba-section-title"><span className="sba-blue-block">■</span> Key Achievements</h2>
          {achievements.map((ach, i) => (
            <div key={i} className="sba-bullet">o {typeof ach === 'string' ? ach : JSON.stringify(ach)}</div>
          ))}
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <div 
          className={getSectionClass('certifications')}
          onClick={() => handleSectionClick('certifications')}
        >
          <h2 className="sba-section-title"><span className="sba-blue-block">■</span> Certifications</h2>
          {certifications.map((c, i) => (
            <div key={i} className="sba-bullet">o <strong>{c.title}</strong> {c.issuer ? `- ${c.issuer}` : ''} {c.date ? `(${c.date})` : ''}</div>
          ))}
        </div>
      )}

      {/* Extracurricular Activities */}
      {extracurricular.length > 0 && (
        <div 
          className={getSectionClass('extracurricular')}
          onClick={() => handleSectionClick('extracurricular')}
        >
          <h2 className="sba-section-title"><span className="sba-blue-block">■</span> Extracurricular Activities</h2>
          {extracurricular.map((act, i) => (
            <div key={i} className="sba-bullet">o {act}</div>
          ))}
        </div>
      )}

      {/* Skills */}
      {(skills1.length > 0 || skills2.length > 0) && (
        <div 
          className={getSectionClass('skills')}
          onClick={() => handleSectionClick('skills')}
        >
          <h2 className="sba-section-title"><span className="sba-blue-block">■</span> Technical Skills</h2>
          {skills1.length > 0 && <div className="sba-bullet">o <strong>Core Stack:</strong> {skills1.join(', ')}</div>}
          {skills2.length > 0 && <div className="sba-bullet">o <strong>Tools & Software:</strong> {skills2.join(', ')}</div>}
        </div>
      )}

      {/* Languages & Hobbies */}
      {(languages.length > 0 || hobbies.length > 0) && (
        <div 
          className={getSectionClass('hobbies')}
          onClick={() => handleSectionClick('hobbies')}
        >
          <h2 className="sba-section-title"><span className="sba-blue-block">■</span> Languages & Hobbies</h2>
          {languages.length > 0 && <div className="sba-bullet">o <strong>Languages:</strong> {languages.join(', ')}</div>}
          {hobbies.length > 0 && <div className="sba-bullet">o <strong>Hobbies:</strong> {hobbies.join(', ')}</div>}
        </div>
      )}

      {/* Bottom Footer */}
      <div className="sba-footer-row">
        <span>📍 {heading.location || 'Location'}</span>
        <span>📞 (+91) {heading.phone || 'Phone'}</span>
        <span>✉️ {heading.email || 'email@example.com'}</span>
        <span>💼 linkedin.com</span>
        <span className="sba-page-num">1/1</span>
      </div>
    </div>
  );
}

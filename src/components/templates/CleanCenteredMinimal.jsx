import React from 'react';
import './Templates.css';

export default function CleanCenteredMinimal({ data = {}, activeSection = '', onSelectSection, isThumbnail = false }) {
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

  const fullName = heading.fullName || `${heading.firstName || ''} ${heading.surname || ''}`.trim() || 'John Zlad Doe';

  return (
    <div className={`template-sheet-base tmpl-clean-centered-minimal ${isThumbnail ? 'thumbnail-size' : 'full-size'}`}>
      {/* Top Header */}
      <div 
        className={getSectionClass('heading')}
        onClick={() => handleSectionClick('heading')}
      >
        <div className="ccm-header-links">
          <div className="ccm-links-left">
            <div>🐙 my github</div>
            <div>💼 my linkedin</div>
          </div>
          <div className="ccm-name-center">
            <h1>{fullName}</h1>
          </div>
          <div className="ccm-links-right">
            <div>🌐 portfolio site</div>
            <div>✉️ {heading.email || 'my email'}</div>
            {heading.phone && <div>📞 {heading.phone}</div>}
          </div>
        </div>
      </div>

      {/* Summary */}
      {summary.trim() !== '' && (
        <div 
          className={getSectionClass('summary')}
          onClick={() => handleSectionClick('summary')}
        >
          <div className="ccm-centered-divider">
            <span>Summary</span>
          </div>
          <p className="ccm-body-text">{summary}</p>
        </div>
      )}

      {/* Education */}
      {academics.length > 0 && (
        <div 
          className={getSectionClass('academics')}
          onClick={() => handleSectionClick('academics')}
        >
          <div className="ccm-centered-divider">
            <span>Education</span>
          </div>
          {academics.map((edu, idx) => (
            <div key={edu.id || idx} className="ccm-item-block">
              <div className="ccm-item-top-row">
                <span className="ccm-item-title">{edu.institution}</span>
                <span className="ccm-item-date">{edu.duration || 'Aug. 2019 – Present'}</span>
              </div>
              <div className="ccm-item-sub-row">
                <span className="ccm-item-sub">{edu.degree}</span>
                {edu.location && <span className="ccm-item-loc">{edu.location}</span>}
              </div>
              {edu.details && edu.details.map((d, i) => (
                <div key={i} className="ccm-bullet">• {d}</div>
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
          <div className="ccm-centered-divider">
            <span>Experience</span>
          </div>
          {experience.map((exp, idx) => (
            <div key={exp.id || idx} className="ccm-item-block">
              <div className="ccm-item-top-row">
                <span className="ccm-item-title">{exp.role}</span>
                <span className="ccm-item-date">{exp.duration || 'Sep. 2019 – Present'}</span>
              </div>
              <div className="ccm-item-sub-row">
                <span className="ccm-item-sub">{exp.company}</span>
                {heading.location && <span className="ccm-item-loc">{heading.location}</span>}
              </div>
              {exp.details && exp.details.map((d, i) => (
                <div key={i} className="ccm-bullet">• {d}</div>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* Projects & Publications */}
      {projects.length > 0 && (
        <div 
          className={getSectionClass('projects')}
          onClick={() => handleSectionClick('projects')}
        >
          <div className="ccm-centered-divider">
            <span>Publications & Projects</span>
          </div>
          {projects.map((proj, idx) => (
            <div key={proj.id || idx} className="ccm-item-block">
              <div className="ccm-item-title">{proj.title}</div>
              {proj.subtitle && <div className="ccm-item-sub">{proj.subtitle}</div>}
              {proj.description && <div className="ccm-bullet">• {proj.description}</div>}
              {proj.duration && <div className="ccm-bullet">• Duration: {proj.duration}</div>}
            </div>
          ))}
        </div>
      )}

      {/* Technical Skills, Language Skills, and Interests */}
      {(skills1.length > 0 || skills2.length > 0 || languages.length > 0 || hobbies.length > 0) && (
        <div 
          className={getSectionClass('skills')}
          onClick={() => handleSectionClick('skills')}
        >
          <div className="ccm-centered-divider">
            <span>Technical Skills, Language Skills, and Interests</span>
          </div>
          <div className="ccm-skills-list">
            {skills1.length > 0 && (
              <div><strong>Programming Languages:</strong> {skills1.join(', ')}</div>
            )}
            {skills2.length > 0 && (
              <div><strong>Tools & Technologies:</strong> {skills2.join(', ')}</div>
            )}
            {fieldOfInterest.length > 0 && (
              <div><strong>Areas of Interest:</strong> {fieldOfInterest.join(', ')}</div>
            )}
            {languages.length > 0 && (
              <div><strong>Languages:</strong> {languages.join(', ')}</div>
            )}
            {hobbies.length > 0 && (
              <div><strong>Interests:</strong> {hobbies.join(', ')}</div>
            )}
          </div>
        </div>
      )}

      {/* Extracurricular & Achievements */}
      {(extracurricular.length > 0 || achievements.length > 0 || certifications.length > 0) && (
        <div 
          className={getSectionClass('extracurricular')}
          onClick={() => handleSectionClick('extracurricular')}
        >
          <div className="ccm-centered-divider">
            <span>Extracurricular & Achievements</span>
          </div>
          {achievements.map((ach, i) => (
            <div key={i} className="ccm-bullet">• <strong>Achievement:</strong> {ach}</div>
          ))}
          {extracurricular.map((act, i) => (
            <div key={i} className="ccm-bullet">• {act}</div>
          ))}
          {certifications.map((cert, i) => (
            <div key={i} className="ccm-bullet">• <strong>Certification:</strong> {cert.title} ({cert.issuer})</div>
          ))}
        </div>
      )}
    </div>
  );
}

import React from 'react';
import './Templates.css';

export default function ATSProfessional({ data = {}, activeSection = '', onSelectSection, isThumbnail = false }) {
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

  return (
    <div className={`template-sheet-base tmpl-ats-professional ${isThumbnail ? 'thumbnail-size' : 'full-size'}`}>
      {/* Header */}
      <div 
        className={getSectionClass('heading')}
        onClick={() => handleSectionClick('heading')}
      >
        <div className="tmpl-ats-header">
          <h1 className="tmpl-ats-name">{heading.fullName || `${heading.firstName || ''} ${heading.surname || ''}`.trim() || 'YOUR NAME'}</h1>
          <div className="tmpl-ats-contact">
            {heading.email && <span>✉️ {heading.email}</span>}
            {heading.phone && <span> | 📞 {heading.phone}</span>}
            {heading.location && <span> | 📍 {heading.location}</span>}
            {(heading.portfolio || heading.website) && <span> | 🌐 {heading.portfolio || heading.website}</span>}
            <span> | 🐙 github.com</span>
            <span> | 💼 linkedin.com</span>
          </div>
        </div>
      </div>

      {/* Summary */}
      {summary.trim() !== '' && (
        <div 
          className={getSectionClass('summary')}
          onClick={() => handleSectionClick('summary')}
        >
          <div className="tmpl-ats-heading">Professional Summary</div>
          <p style={{ margin: 0 }}>{summary}</p>
        </div>
      )}

      {/* Skills */}
      {(skills1.length > 0 || skills2.length > 0 || data.skillsCategorized) && (
        <div 
          className={getSectionClass('skills')}
          onClick={() => handleSectionClick('skills')}
        >
          <div className="tmpl-ats-heading">Technical & Professional Skills</div>
          {data.skillsCategorized ? (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 16px', fontSize: '0.85rem' }}>
              <div><strong>Languages:</strong> {data.skillsCategorized.languages?.join(', ')}</div>
              <div><strong>Frameworks & Libraries:</strong> {data.skillsCategorized.frameworks?.join(', ')}</div>
              <div><strong>Databases:</strong> {data.skillsCategorized.databases?.join(', ')}</div>
              <div><strong>Tools & Platforms:</strong> {data.skillsCategorized.tools?.join(', ')}</div>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: skills2.length > 0 ? '1fr 1fr' : '1fr', gap: '10px' }}>
              {skills1.length > 0 && (
                <div>
                  <strong>Technical Skills:</strong> {skills1.join(', ')}
                </div>
              )}
              {skills2.length > 0 && (
                <div>
                  <strong>Tools & Technologies:</strong> {skills2.join(', ')}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div 
          className={getSectionClass('experience')}
          onClick={() => handleSectionClick('experience')}
        >
          <div className="tmpl-ats-heading">Work Experience</div>
          {experience.map((exp) => (
            <div key={exp.id || Math.random()} className="tmpl-ats-item">
              <div className="tmpl-ats-item-header">
                <span className="tmpl-ats-item-title">{exp.role}</span>
                <span className="tmpl-ats-item-date">{exp.duration}</span>
              </div>
              <div className="tmpl-ats-item-sub">{exp.company}</div>
              {exp.details && exp.details.length > 0 && (
                <ul className="tmpl-ats-list">
                  {exp.details.map((d, i) => <li key={i}>{d}</li>)}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Academic Details */}
      {academics.length > 0 && (
        <div 
          className={getSectionClass('academics')}
          onClick={() => handleSectionClick('academics')}
        >
          <div className="tmpl-ats-heading">Education</div>
          {academics.map((edu) => (
            <div key={edu.id || Math.random()} className="tmpl-ats-item">
              <div className="tmpl-ats-item-header">
                <span className="tmpl-ats-item-title">{edu.institution} {edu.location ? `- ${edu.location}` : ''}</span>
                <span className="tmpl-ats-item-date">{edu.duration}</span>
              </div>
              <div className="tmpl-ats-item-sub">{edu.degree}</div>
              {edu.details && edu.details.length > 0 && (
                <ul className="tmpl-ats-list">
                  {edu.details.map((d, i) => <li key={i}>{d}</li>)}
                </ul>
              )}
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
          <div className="tmpl-ats-heading">Projects</div>
          {projects.map((proj) => (
            <div key={proj.id || Math.random()} className="tmpl-ats-item">
              <div className="tmpl-ats-item-header">
                <span className="tmpl-ats-item-title">{proj.title}</span>
                <span className="tmpl-ats-item-date">{proj.duration}</span>
              </div>
              {proj.subtitle && <div className="tmpl-ats-item-sub">{proj.subtitle}</div>}
              {proj.description && <p style={{ margin: '4px 0 0 0' }}>{proj.description}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <div 
          className={getSectionClass('certifications')}
          onClick={() => handleSectionClick('certifications')}
        >
          <div className="tmpl-ats-heading">Certifications</div>
          <ul className="tmpl-ats-list">
            {certifications.map((c) => (
              <li key={c.id || Math.random()}>
                <strong>{c.title}</strong> {c.issuer ? `- ${c.issuer}` : ''} {c.date ? `(${c.date})` : ''}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Achievements */}
      {achievements.length > 0 && (
        <div 
          className={getSectionClass('achievements')}
          onClick={() => handleSectionClick('achievements')}
        >
          <div className="tmpl-ats-heading">Key Achievements</div>
          <ul className="tmpl-ats-list">
            {achievements.map((ach, i) => <li key={i}>{ach}</li>)}
          </ul>
        </div>
      )}

      {/* Extracurricular Activities */}
      {extracurricular.length > 0 && (
        <div 
          className={getSectionClass('extracurricular')}
          onClick={() => handleSectionClick('extracurricular')}
        >
          <div className="tmpl-ats-heading">Extracurricular Activities</div>
          <ul className="tmpl-ats-list">
            {extracurricular.map((act, i) => <li key={i}>{act}</li>)}
          </ul>
        </div>
      )}

      {/* Field of Interest */}
      {fieldOfInterest.length > 0 && (
        <div 
          className={getSectionClass('fieldOfInterest')}
          onClick={() => handleSectionClick('fieldOfInterest')}
        >
          <div className="tmpl-ats-heading">Fields of Interest</div>
          <p style={{ margin: 0 }}>{fieldOfInterest.join(', ')}</p>
        </div>
      )}

      {/* Languages */}
      {languages.length > 0 && (
        <div 
          className={getSectionClass('languages')}
          onClick={() => handleSectionClick('languages')}
        >
          <div className="tmpl-ats-heading">Languages</div>
          <p style={{ margin: 0 }}>{languages.join(', ')}</p>
        </div>
      )}

      {/* Hobbies */}
      {hobbies.length > 0 && (
        <div 
          className={getSectionClass('hobbies')}
          onClick={() => handleSectionClick('hobbies')}
        >
          <div className="tmpl-ats-heading">Hobbies & Interests</div>
          <p style={{ margin: 0 }}>{hobbies.join(', ')}</p>
        </div>
      )}
    </div>
  );
}

import React from 'react';
import './Templates.css';

export default function CompactSinglePage({ data = {}, activeSection = '', onSelectSection, isThumbnail = false }) {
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
    <div className={`template-sheet-base tmpl-compact-single-page ${isThumbnail ? 'thumbnail-size' : 'full-size'}`}>
      {/* Compact Header */}
      <div 
        className={getSectionClass('heading')}
        onClick={() => handleSectionClick('heading')}
      >
        <div className="tmpl-compact-header">
          <h1 className="tmpl-compact-name">{heading.fullName || `${heading.firstName || ''} ${heading.surname || ''}`.trim() || 'YOUR NAME'}</h1>
          <div className="tmpl-compact-contact">
            {heading.email && <span>✉️ {heading.email}</span>}
            {heading.phone && <span> | 📞 {heading.phone}</span>}
            {heading.location && <span> | 📍 {heading.location}</span>}
            <span> | 🌐 portfolio</span>
            <span> | 🐙 github</span>
            <span> | 💼 linkedin</span>
          </div>
        </div>
      </div>

      {/* Summary */}
      {summary.trim() !== '' && (
        <div 
          className={getSectionClass('summary')}
          onClick={() => handleSectionClick('summary')}
        >
          <div className="tmpl-compact-heading">Summary</div>
          <p style={{ margin: 0, fontSize: '0.8rem' }}>{summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div 
          className={getSectionClass('experience')}
          onClick={() => handleSectionClick('experience')}
        >
          <div className="tmpl-compact-heading">Experience</div>
          {experience.map((exp) => (
            <div key={exp.id || Math.random()} className="tmpl-item-card-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.82rem' }}>
                <span>{exp.role} - {exp.company}</span>
                <span style={{ fontSize: '0.74rem', color: '#64748b' }}>{exp.duration}</span>
              </div>
              {exp.details && exp.details.length > 0 && (
                <ul style={{ margin: '2px 0 0 0', paddingLeft: '16px', fontSize: '0.78rem', color: '#475569' }}>
                  {exp.details.map((d, i) => <li key={i}>{d}</li>)}
                </ul>
              )}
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
          <div className="tmpl-compact-heading">Education</div>
          {academics.map((edu) => (
            <div key={edu.id || Math.random()} className="tmpl-item-card-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.82rem' }}>
                <span>{edu.degree} - {edu.institution}</span>
                <span style={{ fontSize: '0.74rem', color: '#64748b' }}>{edu.duration}</span>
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
          <div className="tmpl-compact-heading">Projects</div>
          {projects.map((proj) => (
            <div key={proj.id || Math.random()} className="tmpl-item-card-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.82rem' }}>
                <span>{proj.title}</span>
                {proj.duration && <span style={{ fontSize: '0.74rem', color: '#64748b' }}>{proj.duration}</span>}
              </div>
              {proj.description && <p style={{ margin: '2px 0 0 0', fontSize: '0.78rem', color: '#475569' }}>{proj.description}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {(skills1.length > 0 || skills2.length > 0) && (
        <div 
          className={getSectionClass('skills')}
          onClick={() => handleSectionClick('skills')}
        >
          <div className="tmpl-compact-heading">Skills</div>
          <p style={{ margin: 0, fontSize: '0.78rem' }}>{[...skills1, ...skills2].join(', ')}</p>
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <div 
          className={getSectionClass('certifications')}
          onClick={() => handleSectionClick('certifications')}
        >
          <div className="tmpl-compact-heading">Certifications</div>
          <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '0.78rem' }}>
            {certifications.map((c) => <li key={c.id || Math.random()}><strong>{c.title}</strong> ({c.issuer || 'Online'})</li>)}
          </ul>
        </div>
      )}

      {/* Key Achievements */}
      {achievements.length > 0 && (
        <div 
          className={getSectionClass('achievements')}
          onClick={() => handleSectionClick('achievements')}
        >
          <div className="tmpl-compact-heading">Key Achievements</div>
          <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '0.78rem' }}>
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
          <div className="tmpl-compact-heading">Extracurricular Activities</div>
          <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '0.78rem' }}>
            {extracurricular.map((act, i) => <li key={i}>{act}</li>)}
          </ul>
        </div>
      )}

      {/* Additional Information */}
      {(languages.length > 0 || hobbies.length > 0 || fieldOfInterest.length > 0) && (
        <div 
          className={getSectionClass('hobbies')}
          onClick={() => handleSectionClick('hobbies')}
        >
          <div className="tmpl-compact-heading">Additional Information</div>
          {languages.length > 0 && <p style={{ margin: '2px 0', fontSize: '0.78rem' }}><strong>Languages:</strong> {languages.join(', ')}</p>}
          {fieldOfInterest.length > 0 && <p style={{ margin: '2px 0', fontSize: '0.78rem' }}><strong>Fields of Interest:</strong> {fieldOfInterest.join(', ')}</p>}
          {hobbies.length > 0 && <p style={{ margin: '2px 0', fontSize: '0.78rem' }}><strong>Hobbies & Interests:</strong> {hobbies.join(', ')}</p>}
        </div>
      )}
    </div>
  );
}

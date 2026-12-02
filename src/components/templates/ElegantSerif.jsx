import React from 'react';
import './Templates.css';

export default function ElegantSerif({ data = {}, activeSection = '', onSelectSection, isThumbnail = false }) {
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
    <div className={`template-sheet-base tmpl-elegant-serif ${isThumbnail ? 'thumbnail-size' : 'full-size'}`} style={{ fontFamily: 'Georgia, "Times New Roman", Times, serif' }}>
      {/* Header */}
      <div 
        className={getSectionClass('heading')}
        onClick={() => handleSectionClick('heading')}
        style={{ textAlign: 'center', borderBottom: '2px double #4a3b32', paddingBottom: '12px', marginBottom: '14px' }}
      >
        <h1 style={{ margin: '0 0 6px 0', fontSize: '1.6rem', color: '#2c1810', fontWeight: 'bold', letterSpacing: '0.5px' }}>
          {heading.fullName || `${heading.firstName || ''} ${heading.surname || ''}`.trim() || 'FULL NAME'}
        </h1>
        <div style={{ fontSize: '0.8rem', color: '#5c4a3e', fontStyle: 'italic', display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '8px' }}>
          {heading.email && <span>✉️ {heading.email}</span>}
          {heading.phone && <span> • 📞 {heading.phone}</span>}
          {heading.location && <span> • 📍 {heading.location}</span>}
          <span> • 🌐 portfolio</span>
          <span> • 🐙 github</span>
          <span> • 💼 linkedin</span>
        </div>
      </div>

      {/* Summary */}
      {summary.trim() !== '' && (
        <div 
          className={getSectionClass('summary')}
          onClick={() => handleSectionClick('summary')}
          style={{ marginBottom: '14px' }}
        >
          <div style={{ borderBottom: '1px solid #8c6d58', fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 'bold', color: '#4a3b32', marginBottom: '6px' }}>
            Executive Summary
          </div>
          <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: '1.45', color: '#2c1810' }}>{summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div 
          className={getSectionClass('experience')}
          onClick={() => handleSectionClick('experience')}
          style={{ marginBottom: '14px' }}
        >
          <div style={{ borderBottom: '1px solid #8c6d58', fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 'bold', color: '#4a3b32', marginBottom: '8px' }}>
            Professional Experience
          </div>
          {experience.map((exp) => (
            <div key={exp.id || Math.random()} className="tmpl-item-card-box" style={{ marginBottom: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '0.84rem', color: '#2c1810' }}>
                <span>{exp.role} — <em>{exp.company}</em></span>
                <span style={{ fontSize: '0.76rem', color: '#7a6557' }}>{exp.duration}</span>
              </div>
              {exp.details && exp.details.length > 0 && (
                <ul style={{ margin: '4px 0 0 0', paddingLeft: '18px', fontSize: '0.78rem', color: '#3d2e24', lineHeight: '1.4' }}>
                  {exp.details.map((d, i) => <li key={i}>{d}</li>)}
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
          style={{ marginBottom: '14px' }}
        >
          <div style={{ borderBottom: '1px solid #8c6d58', fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 'bold', color: '#4a3b32', marginBottom: '8px' }}>
            Key Projects
          </div>
          {projects.map((proj) => (
            <div key={proj.id || Math.random()} className="tmpl-item-card-box" style={{ marginBottom: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '0.84rem', color: '#2c1810' }}>
                <span>{proj.title}</span>
                <span style={{ fontSize: '0.76rem', color: '#7a6557' }}>{proj.duration}</span>
              </div>
              {proj.subtitle && <div style={{ fontSize: '0.76rem', fontStyle: 'italic', color: '#664d3e' }}>{proj.subtitle}</div>}
              {proj.description && <p style={{ margin: '3px 0 0 0', fontSize: '0.78rem', color: '#3d2e24' }}>{proj.description}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {academics.length > 0 && (
        <div 
          className={getSectionClass('academics')}
          onClick={() => handleSectionClick('academics')}
          style={{ marginBottom: '14px' }}
        >
          <div style={{ borderBottom: '1px solid #8c6d58', fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 'bold', color: '#4a3b32', marginBottom: '8px' }}>
            Education & Academic Background
          </div>
          {academics.map((edu) => (
            <div key={edu.id || Math.random()} className="tmpl-item-card-box" style={{ marginBottom: '6px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '0.84rem', color: '#2c1810' }}>
                <span>{edu.degree}</span>
                <span style={{ fontSize: '0.76rem', color: '#7a6557' }}>{edu.duration}</span>
              </div>
              <div style={{ fontSize: '0.78rem', color: '#5c4a3e', fontStyle: 'italic' }}>{edu.institution}</div>
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {(skills1.length > 0 || skills2.length > 0) && (
        <div 
          className={getSectionClass('skills')}
          onClick={() => handleSectionClick('skills')}
          style={{ marginBottom: '14px' }}
        >
          <div style={{ borderBottom: '1px solid #8c6d58', fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 'bold', color: '#4a3b32', marginBottom: '6px' }}>
            Areas of Expertise
          </div>
          <p style={{ margin: 0, fontSize: '0.8rem', color: '#2c1810', lineHeight: '1.4' }}>
            {[...skills1, ...skills2].join(' • ')}
          </p>
        </div>
      )}

      {/* Achievements & Certifications */}
      {(achievements.length > 0 || certifications.length > 0 || extracurricular.length > 0) && (
        <div 
          className={getSectionClass('achievements')}
          onClick={() => handleSectionClick('achievements')}
          style={{ marginBottom: '14px' }}
        >
          <div style={{ borderBottom: '1px solid #8c6d58', fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 'bold', color: '#4a3b32', marginBottom: '6px' }}>
            Achievements & Certifications
          </div>
          <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.78rem', color: '#3d2e24', lineHeight: '1.4' }}>
            {achievements.map((item, idx) => <li key={`ach-${idx}`}>{typeof item === 'string' ? item : item.title || JSON.stringify(item)}</li>)}
            {certifications.map((item, idx) => <li key={`cert-${idx}`}>{item.title || item} {item.issuer ? `(${item.issuer})` : ''}</li>)}
            {extracurricular.map((item, idx) => <li key={`extra-${idx}`}>{typeof item === 'string' ? item : item.title || JSON.stringify(item)}</li>)}
          </ul>
        </div>
      )}

      {/* Additional Information: Languages & Hobbies */}
      {(languages.length > 0 || hobbies.length > 0 || fieldOfInterest.length > 0) && (
        <div 
          className={getSectionClass('hobbies')}
          onClick={() => handleSectionClick('hobbies')}
          style={{ marginBottom: '14px' }}
        >
          <div style={{ borderBottom: '1px solid #8c6d58', fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 'bold', color: '#4a3b32', marginBottom: '6px' }}>
            Additional Details & Languages
          </div>
          {languages.length > 0 && <p style={{ margin: '2px 0', fontSize: '0.78rem', color: '#3d2e24' }}><strong>Languages:</strong> {languages.join(', ')}</p>}
          {fieldOfInterest.length > 0 && <p style={{ margin: '2px 0', fontSize: '0.78rem', color: '#3d2e24' }}><strong>Fields of Interest:</strong> {fieldOfInterest.join(', ')}</p>}
          {hobbies.length > 0 && <p style={{ margin: '2px 0', fontSize: '0.78rem', color: '#3d2e24' }}><strong>Hobbies:</strong> {hobbies.join(', ')}</p>}
        </div>
      )}
    </div>
  );
}

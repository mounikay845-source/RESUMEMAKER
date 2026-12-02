import React from 'react';
import './Templates.css';

export default function CreativePortfolio({ data = {}, activeSection = '', onSelectSection, isThumbnail = false }) {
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
    <div className={`template-sheet-base tmpl-creative-portfolio ${isThumbnail ? 'thumbnail-size' : 'full-size'}`}>
      {/* Creative Gradient Header */}
      <div 
        className={getSectionClass('heading')}
        onClick={() => handleSectionClick('heading')}
      >
        <div className="tmpl-creative-header">
          <h1 className="tmpl-creative-name">{heading.fullName || `${heading.firstName || ''} ${heading.surname || ''}`.trim() || 'YOUR NAME'}</h1>
          <div className="tmpl-creative-contact">
            {heading.email && <span>✉️ {heading.email}</span>}
            {heading.phone && <span> • 📞 {heading.phone}</span>}
            {heading.location && <span> • 📍 {heading.location}</span>}
            <span> • 🌐 portfolio</span>
            <span> • 🐙 github</span>
            <span> • 💼 linkedin</span>
          </div>
        </div>
      </div>

      {/* Summary */}
      {summary.trim() !== '' && (
        <div 
          className={getSectionClass('summary')}
          onClick={() => handleSectionClick('summary')}
        >
          <div className="tmpl-creative-heading">About Me</div>
          <p style={{ margin: 0, fontSize: '0.84rem', color: '#334155' }}>{summary}</p>
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div 
          className={getSectionClass('projects')}
          onClick={() => handleSectionClick('projects')}
        >
          <div className="tmpl-creative-heading">Featured Creative Projects</div>
          {projects.map((proj) => (
            <div key={proj.id || Math.random()} className="tmpl-item-card-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '0.88rem', color: '#7c3aed' }}>
                <span>{proj.title}</span>
                {proj.duration && <span style={{ fontSize: '0.76rem', color: '#64748b' }}>{proj.duration}</span>}
              </div>
              {proj.subtitle && <div style={{ fontSize: '0.78rem', color: '#4c1d95', fontWeight: 600 }}>{proj.subtitle}</div>}
              {proj.description && <p style={{ margin: '2px 0 0 0', fontSize: '0.8rem', color: '#475569' }}>{proj.description}</p>}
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
          <div className="tmpl-creative-heading">Skills & Toolset</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {[...skills1, ...skills2].map((s, i) => (
              <span key={i} style={{ background: '#f3e8ff', color: '#6b21a8', padding: '3px 10px', borderRadius: '12px', fontSize: '0.76rem', fontWeight: 600 }}>
                {s}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div 
          className={getSectionClass('experience')}
          onClick={() => handleSectionClick('experience')}
        >
          <div className="tmpl-creative-heading">Work & Internships</div>
          {experience.map((exp) => (
            <div key={exp.id || Math.random()} className="tmpl-item-card-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '0.88rem' }}>
                <span>{exp.role}</span>
                <span style={{ fontSize: '0.78rem', color: '#64748b' }}>{exp.duration}</span>
              </div>
              <div style={{ fontSize: '0.82rem', color: '#7c3aed', fontWeight: 600 }}>{exp.company}</div>
              {exp.details && exp.details.length > 0 && (
                <ul style={{ margin: '4px 0 0 0', paddingLeft: '18px', fontSize: '0.8rem', color: '#475569' }}>
                  {exp.details.map((d, i) => <li key={i}>{d}</li>)}
                </ul>
              )}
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
          <div className="tmpl-creative-heading">Key Achievements</div>
          <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.8rem', color: '#475569' }}>
            {achievements.map((ach, i) => <li key={i}>{ach}</li>)}
          </ul>
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <div 
          className={getSectionClass('certifications')}
          onClick={() => handleSectionClick('certifications')}
        >
          <div className="tmpl-creative-heading">Certifications</div>
          <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.8rem', color: '#475569' }}>
            {certifications.map((c, i) => (
              <li key={i}><strong>{c.title}</strong> {c.issuer ? `(${c.issuer})` : ''} {c.date ? `- ${c.date}` : ''}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Extracurricular */}
      {extracurricular.length > 0 && (
        <div 
          className={getSectionClass('extracurricular')}
          onClick={() => handleSectionClick('extracurricular')}
        >
          <div className="tmpl-creative-heading">Extracurricular Activities</div>
          <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.8rem', color: '#475569' }}>
            {extracurricular.map((act, i) => <li key={i}>{act}</li>)}
          </ul>
        </div>
      )}

      {/* Academic Details */}
      {academics.length > 0 && (
        <div 
          className={getSectionClass('academics')}
          onClick={() => handleSectionClick('academics')}
        >
          <div className="tmpl-creative-heading">Education</div>
          {academics.map((edu) => (
            <div key={edu.id || Math.random()} className="tmpl-item-card-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '0.88rem' }}>
                <span>{edu.degree}</span>
                <span style={{ fontSize: '0.78rem', color: '#64748b' }}>{edu.duration}</span>
              </div>
              <div style={{ fontSize: '0.82rem', color: '#7c3aed', fontWeight: 600 }}>{edu.institution}</div>
            </div>
          ))}
        </div>
      )}

      {/* Hobbies & Languages */}
      {(hobbies.length > 0 || languages.length > 0 || fieldOfInterest.length > 0) && (
        <div 
          className={getSectionClass('hobbies')}
          onClick={() => handleSectionClick('hobbies')}
        >
          <div className="tmpl-creative-heading">Interests & Languages</div>
          {languages.length > 0 && <p style={{ margin: '2px 0', fontSize: '0.8rem' }}><strong>Languages:</strong> {languages.join(', ')}</p>}
          {fieldOfInterest.length > 0 && <p style={{ margin: '2px 0', fontSize: '0.8rem' }}><strong>Fields of Interest:</strong> {fieldOfInterest.join(', ')}</p>}
          {hobbies.length > 0 && <p style={{ margin: '2px 0', fontSize: '0.8rem' }}><strong>Hobbies:</strong> {hobbies.join(', ')}</p>}
        </div>
      )}
    </div>
  );
}

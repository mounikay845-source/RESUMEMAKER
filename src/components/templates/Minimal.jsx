import React from 'react';
import './Templates.css';

export default function Minimal({ data = {}, activeSection = '', onSelectSection, isThumbnail = false }) {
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
    <div className={`template-sheet-base tmpl-minimal ${isThumbnail ? 'thumbnail-size' : 'full-size'}`}>
      {/* Minimal Header */}
      <div 
        className={getSectionClass('heading')}
        onClick={() => handleSectionClick('heading')}
      >
        <div className="tmpl-minimal-header">
          <h1 className="tmpl-minimal-name">{heading.fullName || `${heading.firstName || ''} ${heading.surname || ''}`.trim() || 'YOUR NAME'}</h1>
          <div className="tmpl-minimal-contact">
            {heading.email && <span>✉️ {heading.email}</span>}
            {heading.phone && <span>  •  📞 {heading.phone}</span>}
            {heading.location && <span>  •  📍 {heading.location}</span>}
            <span>  •  🌐 portfolio</span>
            <span>  •  🐙 github</span>
            <span>  •  💼 linkedin</span>
          </div>
        </div>
      </div>

      {/* Summary */}
      {summary.trim() !== '' && (
        <div 
          className={getSectionClass('summary')}
          onClick={() => handleSectionClick('summary')}
        >
          <div className="tmpl-minimal-heading">About</div>
          <p className="tmpl-minimal-text" style={{ margin: 0 }}>{summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div 
          className={getSectionClass('experience')}
          onClick={() => handleSectionClick('experience')}
        >
          <div className="tmpl-minimal-heading">Experience</div>
          {experience.map((exp) => (
            <div key={exp.id || Math.random()} className="tmpl-item-card-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', color: '#0f172a' }}>
                <strong>{exp.role}</strong>
                <span style={{ color: '#94a3b8', fontSize: '0.78rem' }}>{exp.duration}</span>
              </div>
              <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{exp.company}</div>
              {exp.details && exp.details.length > 0 && (
                <ul style={{ margin: '4px 0 0 0', paddingLeft: '16px', fontSize: '0.8rem', color: '#475569' }}>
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
          <div className="tmpl-minimal-heading">Education</div>
          {academics.map((edu) => (
            <div key={edu.id || Math.random()} className="tmpl-item-card-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', color: '#0f172a' }}>
                <strong>{edu.degree}</strong>
                <span style={{ color: '#94a3b8', fontSize: '0.78rem' }}>{edu.duration}</span>
              </div>
              <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{edu.institution} {edu.location ? `| ${edu.location}` : ''}</div>
              {edu.details && edu.details.length > 0 && (
                <ul style={{ margin: '4px 0 0 0', paddingLeft: '16px', fontSize: '0.8rem', color: '#475569' }}>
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
          <div className="tmpl-minimal-heading">Projects</div>
          {projects.map((proj) => (
            <div key={proj.id || Math.random()} className="tmpl-item-card-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', color: '#0f172a' }}>
                <strong>{proj.title}</strong>
                {proj.duration && <span style={{ color: '#94a3b8', fontSize: '0.78rem' }}>{proj.duration}</span>}
              </div>
              {proj.subtitle && <div style={{ fontSize: '0.78rem', color: '#3b82f6' }}>{proj.subtitle}</div>}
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
          <div className="tmpl-minimal-heading">Skills</div>
          <p className="tmpl-minimal-text" style={{ margin: 0 }}>
            {[...skills1, ...skills2].join('  •  ')}
          </p>
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <div 
          className={getSectionClass('certifications')}
          onClick={() => handleSectionClick('certifications')}
        >
          <div className="tmpl-minimal-heading">Certifications</div>
          <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '0.8rem', color: '#475569' }}>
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
          <div className="tmpl-minimal-heading">Key Achievements</div>
          <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '0.8rem', color: '#475569' }}>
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
          <div className="tmpl-minimal-heading">Extracurricular Activities</div>
          <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '0.8rem', color: '#475569' }}>
            {extracurricular.map((act, i) => <li key={i}>{act}</li>)}
          </ul>
        </div>
      )}

      {/* Languages, Hobbies & Fields of Interest */}
      {(languages.length > 0 || hobbies.length > 0 || fieldOfInterest.length > 0) && (
        <div 
          className={getSectionClass('hobbies')}
          onClick={() => handleSectionClick('hobbies')}
        >
          <div className="tmpl-minimal-heading">Additional Information</div>
          {languages.length > 0 && <p className="tmpl-minimal-text" style={{ margin: '2px 0' }}><strong>Languages:</strong> {languages.join(', ')}</p>}
          {fieldOfInterest.length > 0 && <p className="tmpl-minimal-text" style={{ margin: '2px 0' }}><strong>Fields of Interest:</strong> {fieldOfInterest.join(', ')}</p>}
          {hobbies.length > 0 && <p className="tmpl-minimal-text" style={{ margin: '2px 0' }}><strong>Hobbies & Interests:</strong> {hobbies.join(', ')}</p>}
        </div>
      )}
    </div>
  );
}

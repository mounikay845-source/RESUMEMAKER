import React from 'react';
import './Templates.css';

export default function ProfessionalClassic({ data = {}, activeSection = '', onSelectSection, isThumbnail = false }) {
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
    <div className={`template-sheet-base tmpl-professional-classic ${isThumbnail ? 'thumbnail-size' : 'full-size'}`}>
      {/* Classic Header */}
      <div 
        className={getSectionClass('heading')}
        onClick={() => handleSectionClick('heading')}
      >
        <div className="tmpl-classic-header">
          <h1 className="tmpl-classic-name">{heading.fullName || `${heading.firstName || ''} ${heading.surname || ''}`.trim() || 'YOUR NAME'}</h1>
          <div className="tmpl-classic-contact">
            {heading.email && <span>✉️ {heading.email}</span>}
            {heading.phone && <span>  |  📞 {heading.phone}</span>}
            {heading.location && <span>  |  📍 {heading.location}</span>}
            <span>  |  🌐 portfolio</span>
            <span>  |  🐙 github</span>
            <span>  |  💼 linkedin</span>
          </div>
        </div>
      </div>

      {/* Executive Summary */}
      {summary.trim() !== '' && (
        <div 
          className={getSectionClass('summary')}
          onClick={() => handleSectionClick('summary')}
        >
          <div className="tmpl-classic-heading">Executive Summary</div>
          <p style={{ margin: 0, fontSize: '0.85rem', color: '#1f2937', textAlign: 'justify', lineHeight: 1.55 }}>{summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div 
          className={getSectionClass('experience')}
          onClick={() => handleSectionClick('experience')}
        >
          <div className="tmpl-classic-heading">Professional Experience</div>
          {experience.map((exp) => (
            <div key={exp.id || Math.random()} className="tmpl-item-card-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span className="tmpl-classic-item-title">{exp.role}</span>
                <span style={{ fontSize: '0.8rem', color: '#4b5563', fontStyle: 'italic' }}>{exp.duration}</span>
              </div>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#374151' }}>{exp.company}</div>
              {exp.details && exp.details.length > 0 && (
                <ul style={{ margin: '4px 0 0 0', paddingLeft: '18px', fontSize: '0.82rem', color: '#374151' }}>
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
          <div className="tmpl-classic-heading">Education</div>
          {academics.map((edu) => (
            <div key={edu.id || Math.random()} className="tmpl-item-card-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span className="tmpl-classic-item-title">{edu.institution} {edu.location ? `(${edu.location})` : ''}</span>
                <span style={{ fontSize: '0.8rem', color: '#4b5563', fontStyle: 'italic' }}>{edu.duration}</span>
              </div>
              <div style={{ fontSize: '0.82rem', fontStyle: 'italic', color: '#4b5563' }}>{edu.degree}</div>
              {edu.details && edu.details.length > 0 && (
                <ul style={{ margin: '4px 0 0 0', paddingLeft: '18px', fontSize: '0.82rem', color: '#374151' }}>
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
          <div className="tmpl-classic-heading">Key Projects</div>
          {projects.map((proj) => (
            <div key={proj.id || Math.random()} className="tmpl-item-card-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span className="tmpl-classic-item-title">{proj.title}</span>
                {proj.duration && <span style={{ fontSize: '0.8rem', color: '#4b5563', fontStyle: 'italic' }}>{proj.duration}</span>}
              </div>
              {proj.subtitle && <div style={{ fontSize: '0.8rem', fontStyle: 'italic', color: '#4b5563' }}>{proj.subtitle}</div>}
              {proj.description && <p style={{ margin: '2px 0 0 0', fontSize: '0.82rem', color: '#374151' }}>{proj.description}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Core Competencies & Skills */}
      {(skills1.length > 0 || skills2.length > 0) && (
        <div 
          className={getSectionClass('skills')}
          onClick={() => handleSectionClick('skills')}
        >
          <div className="tmpl-classic-heading">Core Competencies & Skills</div>
          <div style={{ fontSize: '0.82rem', color: '#1f2937' }}>
            {skills1.length > 0 && <div><strong>Primary Competencies:</strong> {skills1.join(', ')}</div>}
            {skills2.length > 0 && <div style={{ marginTop: '2px' }}><strong>Technical Expertise:</strong> {skills2.join(', ')}</div>}
          </div>
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <div 
          className={getSectionClass('certifications')}
          onClick={() => handleSectionClick('certifications')}
        >
          <div className="tmpl-classic-heading">Certifications & Licenses</div>
          <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.82rem', color: '#374151' }}>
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
          <div className="tmpl-classic-heading">Honors & Achievements</div>
          <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.82rem', color: '#374151' }}>
            {achievements.map((ach, i) => <li key={i}>{typeof ach === 'string' ? ach : JSON.stringify(ach)}</li>)}
          </ul>
        </div>
      )}

      {/* Extracurricular Activities */}
      {extracurricular.length > 0 && (
        <div 
          className={getSectionClass('extracurricular')}
          onClick={() => handleSectionClick('extracurricular')}
        >
          <div className="tmpl-classic-heading">Extracurricular Activities</div>
          <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.82rem', color: '#374151' }}>
            {extracurricular.map((act, i) => <li key={i}>{act}</li>)}
          </ul>
        </div>
      )}

      {/* Additional Details */}
      {(languages.length > 0 || hobbies.length > 0 || fieldOfInterest.length > 0) && (
        <div 
          className={getSectionClass('hobbies')}
          onClick={() => handleSectionClick('hobbies')}
        >
          <div className="tmpl-classic-heading">Additional Information</div>
          {languages.length > 0 && <p style={{ margin: '2px 0', fontSize: '0.82rem' }}><strong>Languages:</strong> {languages.join(', ')}</p>}
          {fieldOfInterest.length > 0 && <p style={{ margin: '2px 0', fontSize: '0.82rem' }}><strong>Fields of Interest:</strong> {fieldOfInterest.join(', ')}</p>}
          {hobbies.length > 0 && <p style={{ margin: '2px 0', fontSize: '0.82rem' }}><strong>Hobbies & Interests:</strong> {hobbies.join(', ')}</p>}
        </div>
      )}
    </div>
  );
}

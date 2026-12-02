import React from 'react';
import './Templates.css';

export default function Student({ data = {}, activeSection = '', onSelectSection, isThumbnail = false }) {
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

  const latestEdu = academics[0] || {};

  return (
    <div className={`template-sheet-base tmpl-student ${isThumbnail ? 'thumbnail-size' : 'full-size'}`}>
      {/* Student Banner Header */}
      <div 
        className={getSectionClass('heading')}
        onClick={() => handleSectionClick('heading')}
      >
        <div className="tmpl-student-header">
          <h1 className="tmpl-student-name">{heading.fullName || `${heading.firstName || ''} ${heading.surname || ''}`.trim() || 'YOUR NAME'}</h1>
          {latestEdu.degree && <div className="tmpl-student-tagline">{latestEdu.degree}</div>}
          <div className="tmpl-student-contact">
            {heading.email && <span>✉️ {heading.email}</span>}
            {heading.phone && <span>📞 {heading.phone}</span>}
            {heading.location && <span>📍 {heading.location}</span>}
            <span>🌐 portfolio</span>
            <span>🐙 github</span>
            <span>💼 linkedin</span>
          </div>
        </div>
      </div>

      {/* Summary */}
      {summary.trim() !== '' && (
        <div 
          className={getSectionClass('summary')}
          onClick={() => handleSectionClick('summary')}
        >
          <div className="tmpl-student-heading">Career Objective</div>
          <p style={{ margin: 0, fontSize: '0.82rem', color: '#334155' }}>{summary}</p>
        </div>
      )}

      {/* Education - Prominent for Students */}
      {academics.length > 0 && (
        <div 
          className={getSectionClass('academics')}
          onClick={() => handleSectionClick('academics')}
        >
          <div className="tmpl-student-heading">Education Details</div>
          {academics.map((edu) => (
            <div key={edu.id || Math.random()} className="tmpl-student-edu-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.88rem' }}>
                <span>{edu.institution}</span>
                <span style={{ fontSize: '0.78rem', color: '#64748b' }}>{edu.duration}</span>
              </div>
              <div style={{ fontWeight: 600, color: '#2563eb', fontSize: '0.82rem' }}>{edu.degree} {edu.location ? `(${edu.location})` : ''}</div>
              {edu.details && edu.details.length > 0 && (
                <ul style={{ margin: '4px 0 0 0', paddingLeft: '16px', fontSize: '0.8rem', color: '#475569' }}>
                  {edu.details.map((d, i) => <li key={i}>{d}</li>)}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Featured Projects - Prominent for Fresher Applications */}
      {projects.length > 0 && (
        <div 
          className={getSectionClass('projects')}
          onClick={() => handleSectionClick('projects')}
        >
          <div className="tmpl-student-heading">Academic & Personal Projects</div>
          {projects.map((proj) => (
            <div key={proj.id || Math.random()} className="tmpl-item-card-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.86rem' }}>
                <span>{proj.title}</span>
                {proj.duration && <span style={{ fontSize: '0.76rem', color: '#64748b' }}>{proj.duration}</span>}
              </div>
              {proj.subtitle && <div style={{ fontSize: '0.78rem', color: '#2563eb' }}>{proj.subtitle}</div>}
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
          <div className="tmpl-student-heading">Technical & Soft Skills</div>
          <div style={{ fontSize: '0.82rem', color: '#334155' }}>
            {skills1.length > 0 && <div><strong>Technical Skills:</strong> {skills1.join(', ')}</div>}
            {skills2.length > 0 && <div style={{ marginTop: '2px' }}><strong>Tools & Other Skills:</strong> {skills2.join(', ')}</div>}
          </div>
        </div>
      )}

      {/* Internships & Experience */}
      {experience.length > 0 && (
        <div 
          className={getSectionClass('experience')}
          onClick={() => handleSectionClick('experience')}
        >
          <div className="tmpl-student-heading">Internships & Work Experience</div>
          {experience.map((exp) => (
            <div key={exp.id || Math.random()} className="tmpl-item-card-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.86rem' }}>
                <span>{exp.role} - {exp.company}</span>
                <span style={{ fontSize: '0.76rem', color: '#64748b' }}>{exp.duration}</span>
              </div>
              {exp.details && exp.details.length > 0 && (
                <ul style={{ margin: '4px 0 0 0', paddingLeft: '16px', fontSize: '0.8rem', color: '#475569' }}>
                  {exp.details.map((d, i) => <li key={i}>{d}</li>)}
                </ul>
              )}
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
          <div className="tmpl-student-heading">Certifications & Online Courses</div>
          <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '0.8rem', color: '#334155' }}>
            {certifications.map((c) => (
              <li key={c.id || Math.random()}>
                <strong>{c.title}</strong> {c.issuer ? `- ${c.issuer}` : ''} {c.date ? `(${c.date})` : ''}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Achievements & Extracurricular */}
      {achievements.length > 0 && (
        <div 
          className={getSectionClass('achievements')}
          onClick={() => handleSectionClick('achievements')}
        >
          <div className="tmpl-student-heading">Achievements & Honors</div>
          <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '0.8rem', color: '#334155' }}>
            {achievements.map((ach, i) => <li key={i}>{typeof ach === 'string' ? ach : JSON.stringify(ach)}</li>)}
          </ul>
        </div>
      )}

      {extracurricular.length > 0 && (
        <div 
          className={getSectionClass('extracurricular')}
          onClick={() => handleSectionClick('extracurricular')}
        >
          <div className="tmpl-student-heading">Extracurricular Activities</div>
          <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '0.8rem', color: '#334155' }}>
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
          <div className="tmpl-student-heading">Additional Information</div>
          {fieldOfInterest.length > 0 && <p style={{ margin: '2px 0', fontSize: '0.8rem' }}><strong>Fields of Interest:</strong> {fieldOfInterest.join(', ')}</p>}
          {languages.length > 0 && <p style={{ margin: '2px 0', fontSize: '0.8rem' }}><strong>Languages Spoken:</strong> {languages.join(', ')}</p>}
          {hobbies.length > 0 && <p style={{ margin: '2px 0', fontSize: '0.8rem' }}><strong>Hobbies & Interests:</strong> {hobbies.join(', ')}</p>}
        </div>
      )}
    </div>
  );
}

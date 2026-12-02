import React from 'react';
import './Templates.css';

export default function ExecutiveLeadership({ data = {}, activeSection = '', onSelectSection, isThumbnail = false }) {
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
    <div className={`template-sheet-base tmpl-executive-leadership ${isThumbnail ? 'thumbnail-size' : 'full-size'}`}>
      {/* Executive Header */}
      <div 
        className={getSectionClass('heading')}
        onClick={() => handleSectionClick('heading')}
      >
        <div className="tmpl-exec-header">
          <h1 className="tmpl-exec-name">{heading.fullName || `${heading.firstName || ''} ${heading.surname || ''}`.trim() || 'YOUR NAME'}</h1>
          <div className="tmpl-exec-contact">
            {heading.email && <span>✉️ {heading.email}</span>}
            {heading.phone && <span>  |  📞 {heading.phone}</span>}
            {heading.location && <span>  |  📍 {heading.location}</span>}
            <span>  |  🌐 portfolio</span>
            <span>  |  🐙 github</span>
            <span>  |  💼 linkedin</span>
          </div>
        </div>
      </div>

      {/* Summary */}
      {summary.trim() !== '' && (
        <div 
          className={getSectionClass('summary')}
          onClick={() => handleSectionClick('summary')}
        >
          <div className="tmpl-exec-heading">Executive Profile</div>
          <p style={{ margin: 0, fontSize: '0.85rem', color: '#334155' }}>{summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div 
          className={getSectionClass('experience')}
          onClick={() => handleSectionClick('experience')}
        >
          <div className="tmpl-exec-heading">Leadership & Professional Experience</div>
          {experience.map((exp) => (
            <div key={exp.id || Math.random()} className="tmpl-item-card-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '0.88rem' }}>
                <span>{exp.role}</span>
                <span style={{ fontSize: '0.78rem', color: '#64748b' }}>{exp.duration}</span>
              </div>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#1e3a8a' }}>{exp.company}</div>
              {exp.details && exp.details.length > 0 && (
                <ul style={{ margin: '4px 0 0 0', paddingLeft: '18px', fontSize: '0.8rem', color: '#475569' }}>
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
          <div className="tmpl-exec-heading">Education & Credentials</div>
          {academics.map((edu) => (
            <div key={edu.id || Math.random()} className="tmpl-item-card-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '0.88rem' }}>
                <span>{edu.degree}</span>
                <span style={{ fontSize: '0.78rem', color: '#64748b' }}>{edu.duration}</span>
              </div>
              <div style={{ fontSize: '0.82rem', color: '#1e3a8a', fontWeight: 600 }}>{edu.institution} {edu.location ? `(${edu.location})` : ''}</div>
              {edu.details && edu.details.length > 0 && (
                <ul style={{ margin: '4px 0 0 0', paddingLeft: '18px', fontSize: '0.8rem', color: '#475569' }}>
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
          <div className="tmpl-exec-heading">Key Strategic Initiatives & Projects</div>
          {projects.map((proj) => (
            <div key={proj.id || Math.random()} className="tmpl-item-card-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '0.86rem' }}>
                <span>{proj.title}</span>
                {proj.duration && <span style={{ fontSize: '0.76rem', color: '#64748b' }}>{proj.duration}</span>}
              </div>
              {proj.subtitle && <div style={{ fontSize: '0.78rem', color: '#1e3a8a' }}>{proj.subtitle}</div>}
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
          <div className="tmpl-exec-heading">Core Competencies</div>
          <div style={{ fontSize: '0.82rem', color: '#334155' }}>
            {[...skills1, ...skills2].join('  •  ')}
          </div>
        </div>
      )}

      {/* Certifications & Achievements */}
      {certifications.length > 0 && (
        <div 
          className={getSectionClass('certifications')}
          onClick={() => handleSectionClick('certifications')}
        >
          <div className="tmpl-exec-heading">Certifications</div>
          <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.8rem', color: '#334155' }}>
            {certifications.map((c) => (
              <li key={c.id || Math.random()}>
                <strong>{c.title}</strong> {c.issuer ? `- ${c.issuer}` : ''} {c.date ? `(${c.date})` : ''}
              </li>
            ))}
          </ul>
        </div>
      )}

      {achievements.length > 0 && (
        <div 
          className={getSectionClass('achievements')}
          onClick={() => handleSectionClick('achievements')}
        >
          <div className="tmpl-exec-heading">Honors & Key Achievements</div>
          <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.8rem', color: '#334155' }}>
            {achievements.map((ach, i) => (
              <li key={i}>{typeof ach === 'string' ? ach : (ach.title || JSON.stringify(ach))}</li>
            ))}
          </ul>
        </div>
      )}

      {extracurricular.length > 0 && (
        <div 
          className={getSectionClass('extracurricular')}
          onClick={() => handleSectionClick('extracurricular')}
        >
          <div className="tmpl-exec-heading">Extracurricular Activities</div>
          <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.8rem', color: '#334155' }}>
            {extracurricular.map((act, i) => (
              <li key={i}>{typeof act === 'string' ? act : (act.title || JSON.stringify(act))}</li>
            ))}
          </ul>
        </div>
      )}

      {languages.length > 0 && (
        <div 
          className={getSectionClass('languages')}
          onClick={() => handleSectionClick('languages')}
        >
          <div className="tmpl-exec-heading">Languages</div>
          <div style={{ fontSize: '0.82rem', color: '#334155' }}>
            {languages.map(l => typeof l === 'string' ? l : (l.language || l.name || JSON.stringify(l))).join('  •  ')}
          </div>
        </div>
      )}

      {hobbies.length > 0 && (
        <div 
          className={getSectionClass('hobbies')}
          onClick={() => handleSectionClick('hobbies')}
        >
          <div className="tmpl-exec-heading">Hobbies & Interests</div>
          <div style={{ fontSize: '0.82rem', color: '#334155' }}>
            {hobbies.map(h => typeof h === 'string' ? h : (h.name || JSON.stringify(h))).join('  •  ')}
          </div>
        </div>
      )}

      {fieldOfInterest.length > 0 && (
        <div 
          className={getSectionClass('fieldOfInterest')}
          onClick={() => handleSectionClick('fieldOfInterest')}
        >
          <div className="tmpl-exec-heading">Fields of Interest</div>
          <div style={{ fontSize: '0.82rem', color: '#334155' }}>
            {fieldOfInterest.map(f => typeof f === 'string' ? f : (f.name || JSON.stringify(f))).join('  •  ')}
          </div>
        </div>
      )}
    </div>
  );
}

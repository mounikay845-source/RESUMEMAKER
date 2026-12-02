import React from 'react';
import { Mail, Phone, MapPin, Globe, Code, Briefcase, GraduationCap, Award, Star, CheckCircle, Heart } from 'lucide-react';
import './Templates.css';

export default function ModernDeveloper({ data = {}, activeSection = '', onSelectSection, isThumbnail = false }) {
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

  const allSkills = [...skills1, ...skills2];

  return (
    <div className={`template-sheet-base tmpl-modern-developer ${isThumbnail ? 'thumbnail-size' : 'full-size'}`}>
      {/* Dark Modern Developer Banner Header */}
      <div 
        className={getSectionClass('heading')}
        onClick={() => handleSectionClick('heading')}
      >
        <div className="tmpl-modern-header">
          <div className="tmpl-modern-avatar" style={{ overflow: 'hidden' }}>
            {heading.photoUrl ? (
              <img src={heading.photoUrl} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <span>{heading.initials || 'DEV'}</span>
            )}
          </div>
          <div className="tmpl-modern-header-info">
            <h1 className="tmpl-modern-name">{heading.fullName || `${heading.firstName || ''} ${heading.surname || ''}`.trim() || 'FULL STACK DEVELOPER'}</h1>
            <div className="tmpl-modern-contact">
              {heading.email && <span>✉️ {heading.email}</span>}
              {heading.phone && <span>📞 {heading.phone}</span>}
              {heading.location && <span>📍 {heading.location}</span>}
              <span>🌐 portfolio-site.com</span>
              <span>🐙 github.com</span>
              <span>💼 linkedin.com</span>
            </div>
          </div>
        </div>
      </div>

      {/* Summary */}
      {summary.trim() !== '' && (
        <div 
          className={getSectionClass('summary')}
          onClick={() => handleSectionClick('summary')}
        >
          <div className="tmpl-modern-heading"><Code size={16} /> Professional Overview</div>
          <p style={{ margin: 0, color: '#334155' }}>{summary}</p>
        </div>
      )}

      {/* Developer Skills Badges */}
      {allSkills.length > 0 && (
        <div 
          className={getSectionClass('skills')}
          onClick={() => handleSectionClick('skills')}
        >
          <div className="tmpl-modern-heading"><Star size={16} /> Technical Stack & Skills</div>
          <div className="tmpl-modern-skills-grid">
            {allSkills.map((skill, idx) => (
              <span key={idx} className="tmpl-modern-skill-badge">{skill}</span>
            ))}
          </div>
        </div>
      )}

      {/* Featured Projects */}
      {projects.length > 0 && (
        <div 
          className={getSectionClass('projects')}
          onClick={() => handleSectionClick('projects')}
        >
          <div className="tmpl-modern-heading"><Code size={16} /> Featured Software Projects</div>
          {projects.map((proj) => (
            <div key={proj.id || Math.random()} className="tmpl-modern-proj-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="tmpl-modern-proj-title">{proj.title}</span>
                {proj.duration && <span style={{ fontSize: '0.74rem', color: '#64748b' }}>{proj.duration}</span>}
              </div>
              {proj.subtitle && <div className="tmpl-modern-proj-sub">{proj.subtitle}</div>}
              {proj.description && <p style={{ margin: '4px 0 0 0', fontSize: '0.8rem', color: '#334155' }}>{proj.description}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Work Experience */}
      {experience.length > 0 && (
        <div 
          className={getSectionClass('experience')}
          onClick={() => handleSectionClick('experience')}
        >
          <div className="tmpl-modern-heading"><Briefcase size={16} /> Work Experience</div>
          {experience.map((exp) => (
            <div key={exp.id || Math.random()} className="tmpl-item-card-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                <span>{exp.role} - {exp.company}</span>
                <span style={{ fontSize: '0.78rem', color: '#64748b' }}>{exp.duration}</span>
              </div>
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
          <div className="tmpl-modern-heading"><GraduationCap size={16} /> Education</div>
          {academics.map((edu) => (
            <div key={edu.id || Math.random()} className="tmpl-item-card-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                <span>{edu.institution} {edu.location ? `(${edu.location})` : ''}</span>
                <span style={{ fontSize: '0.78rem', color: '#64748b' }}>{edu.duration}</span>
              </div>
              <div style={{ fontSize: '0.82rem', color: '#ff6b00', fontWeight: 600 }}>{edu.degree}</div>
              {edu.details && edu.details.length > 0 && (
                <ul style={{ margin: '4px 0 0 0', paddingLeft: '18px', fontSize: '0.8rem', color: '#475569' }}>
                  {edu.details.map((d, i) => <li key={i}>{d}</li>)}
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
          <div className="tmpl-modern-heading"><Award size={16} /> Certifications & Badges</div>
          <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.8rem', color: '#334155' }}>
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
          <div className="tmpl-modern-heading"><CheckCircle size={16} /> Key Achievements</div>
          <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.8rem', color: '#334155' }}>
            {achievements.map((ach, i) => <li key={i}>{typeof ach === 'string' ? ach : JSON.stringify(ach)}</li>)}
          </ul>
        </div>
      )}

      {extracurricular.length > 0 && (
        <div 
          className={getSectionClass('extracurricular')}
          onClick={() => handleSectionClick('extracurricular')}
        >
          <div className="tmpl-modern-heading"><CheckCircle size={16} /> Extracurricular Activities</div>
          <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.8rem', color: '#334155' }}>
            {extracurricular.map((act, i) => <li key={i}>{act}</li>)}
          </ul>
        </div>
      )}

      {/* Languages, Hobbies & Interests */}
      {(languages.length > 0 || hobbies.length > 0 || fieldOfInterest.length > 0) && (
        <div 
          className={getSectionClass('hobbies')}
          onClick={() => handleSectionClick('hobbies')}
        >
          <div className="tmpl-modern-heading"><Heart size={16} /> Additional Details & Languages</div>
          {languages.length > 0 && <p style={{ margin: '2px 0', fontSize: '0.8rem' }}><strong>Languages:</strong> {languages.join(', ')}</p>}
          {fieldOfInterest.length > 0 && <p style={{ margin: '2px 0', fontSize: '0.8rem' }}><strong>Fields of Interest:</strong> {fieldOfInterest.join(', ')}</p>}
          {hobbies.length > 0 && <p style={{ margin: '2px 0', fontSize: '0.8rem' }}><strong>Hobbies:</strong> {hobbies.join(', ')}</p>}
        </div>
      )}
    </div>
  );
}

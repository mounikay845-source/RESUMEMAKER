import React from 'react';
import './Templates.css';

export default function NavySidebarMinimal({ data = {}, activeSection = '', onSelectSection, isThumbnail = false }) {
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

  const fullName = heading.fullName || `${heading.firstName || ''} ${heading.surname || ''}`.trim() || 'John doe';

  return (
    <div className={`template-sheet-base tmpl-navy-sidebar-minimal ${isThumbnail ? 'thumbnail-size' : 'full-size'}`}>
      <div className="nsm-grid">
        {/* Left Dark Navy Sidebar */}
        <div className="nsm-sidebar">
          {/* Avatar if uploaded */}
          {heading.photoUrl && (
            <div className="nsm-avatar-box">
              <img src={heading.photoUrl} alt="Profile" className="nsm-avatar-img" />
            </div>
          )}

          {/* Personal info */}
          <div className="nsm-side-block">
            <h3 className="nsm-side-title">Personal info</h3>
            <hr className="nsm-side-rule" />
            <div className="nsm-side-list">
              {heading.phone && <div><span className="nsm-icon">📞</span> {heading.phone}</div>}
              {heading.email && <div><span className="nsm-icon">✉️</span> {heading.email}</div>}
              {heading.location && <div><span className="nsm-icon">📍</span> {heading.location}</div>}
            </div>
          </div>

          {/* Links */}
          <div className="nsm-side-block">
            <h3 className="nsm-side-title">Links</h3>
            <hr className="nsm-side-rule" />
            <div className="nsm-side-list">
              <div><span className="nsm-icon">🌐</span> Portfolio</div>
              <div><span className="nsm-icon">🐙</span> Github</div>
              <div><span className="nsm-icon">💼</span> LinkedIn</div>
            </div>
          </div>

          {/* Skills */}
          {(skills1.length > 0 || skills2.length > 0) && (
            <div 
              className={getSectionClass('skills')}
              onClick={() => handleSectionClick('skills')}
            >
              <div className="nsm-side-block">
                <h3 className="nsm-side-title">Skills</h3>
                <hr className="nsm-side-rule" />
                <div className="nsm-side-list">
                  {[...skills1, ...skills2].map((sk, i) => (
                    <div key={i}>○ {sk}</div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Languages */}
          {languages.length > 0 && (
            <div 
              className={getSectionClass('languages')}
              onClick={() => handleSectionClick('languages')}
            >
              <div className="nsm-side-block">
                <h3 className="nsm-side-title">Languages</h3>
                <hr className="nsm-side-rule" />
                <div className="nsm-side-list">
                  {languages.map((lang, i) => (
                    <div key={i} className="nsm-lang-badge">🌐 {lang}</div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Main Column */}
        <div className="nsm-main-content">
          {/* Header Name & Title */}
          <div 
            className={getSectionClass('heading')}
            onClick={() => handleSectionClick('heading')}
          >
            <h1 className="nsm-main-name">{fullName}</h1>
            <div className="nsm-main-job">{fieldOfInterest[0] || 'Software Developer'}</div>
          </div>

          {/* Summary */}
          {summary.trim() !== '' && (
            <div 
              className={getSectionClass('summary')}
              onClick={() => handleSectionClick('summary')}
            >
              <p className="nsm-short-desc">{summary}</p>
            </div>
          )}

          {/* Work Experience */}
          {experience.length > 0 && (
            <div 
              className={getSectionClass('experience')}
              onClick={() => handleSectionClick('experience')}
            >
              <div className="nsm-section-header">
                <h2>Work Experience</h2>
                <hr />
              </div>
              {experience.map((exp, idx) => (
                <div key={exp.id || idx} className="nsm-item">
                  <strong className="nsm-item-title">{exp.role}, {exp.company}</strong>
                  <div className="nsm-item-date">{exp.duration || 'January 2023 - Present'}</div>
                  {exp.details && exp.details.map((d, i) => (
                    <div key={i} className="nsm-bullet">• {d}</div>
                  ))}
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
              <div className="nsm-section-header">
                <h2>Education</h2>
                <hr />
              </div>
              {academics.map((edu, idx) => (
                <div key={edu.id || idx} className="nsm-item">
                  <strong className="nsm-item-title">{edu.degree}, {edu.institution}</strong>
                  <div className="nsm-item-date">{edu.duration || 'September 2022 - June 2026'}</div>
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
              <div className="nsm-section-header">
                <h2>Achievements & Honors</h2>
                <hr />
              </div>
              {achievements.map((ach, i) => (
                <div key={i} className="nsm-bullet">
                  • {typeof ach === 'string' ? ach : (ach.title || JSON.stringify(ach))}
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
              <div className="nsm-section-header">
                <h2>Certifications</h2>
                <hr />
              </div>
              {certifications.map((c, i) => (
                <div key={i} className="nsm-item">
                  <strong className="nsm-item-title">{c.title}</strong>
                  <div className="nsm-item-date">{c.issuer} {c.date ? `(${c.date})` : ''}</div>
                </div>
              ))}
            </div>
          )}

          {/* Extracurricular Activities */}
          {extracurricular.length > 0 && (
            <div 
              className={getSectionClass('extracurricular')}
              onClick={() => handleSectionClick('extracurricular')}
            >
              <div className="nsm-section-header">
                <h2>Extracurricular Activities</h2>
                <hr />
              </div>
              {extracurricular.map((act, i) => (
                <div key={i} className="nsm-bullet">
                  • {typeof act === 'string' ? act : (act.title || JSON.stringify(act))}
                </div>
              ))}
            </div>
          )}

          {/* Hobbies & Fields of Interest */}
          {(hobbies.length > 0 || fieldOfInterest.length > 0) && (
            <div 
              className={getSectionClass('hobbies')}
              onClick={() => handleSectionClick('hobbies')}
            >
              <div className="nsm-section-header">
                <h2>Hobbies & Fields of Interest</h2>
                <hr />
              </div>
              {hobbies.length > 0 && (
                <div className="nsm-bullet">
                  • <strong>Hobbies:</strong> {hobbies.map(h => typeof h === 'string' ? h : (h.name || JSON.stringify(h))).join(', ')}
                </div>
              )}
              {fieldOfInterest.length > 0 && (
                <div className="nsm-bullet">
                  • <strong>Fields of Interest:</strong> {fieldOfInterest.map(f => typeof f === 'string' ? f : (f.name || JSON.stringify(f))).join(', ')}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

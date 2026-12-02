import React from 'react';
import './Templates.css';

export default function PurpleAcademicSidebar({ data = {}, activeSection = '', onSelectSection, isThumbnail = false }) {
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

  const fullName = heading.fullName || `${heading.firstName || ''} ${heading.surname || ''}`.trim() || 'TEHZEEB JAFRI';

  return (
    <div className={`template-sheet-base tmpl-purple-academic ${isThumbnail ? 'thumbnail-size' : 'full-size'}`}>
      {/* Header */}
      <div 
        className={getSectionClass('heading')}
        onClick={() => handleSectionClick('heading')}
      >
        <div className="pas-header-flex">
          <div className="pas-header-info">
            <h1 className="pas-name">{fullName.toUpperCase()}</h1>
            <div className="pas-subtitle">
              {fieldOfInterest[0] || 'Professional Engineer & Passionate Educator'}
            </div>
            <div className="pas-contact-grid">
              {heading.email && <div><span className="pas-purple-icon">✉️</span> {heading.email}</div>}
              {heading.phone && <div><span className="pas-purple-icon">📞</span> {heading.phone}</div>}
              {heading.location && <div><span className="pas-purple-icon">📍</span> {heading.location}</div>}
              <div><span className="pas-purple-icon">🌐</span> portfolio.com</div>
              <div><span className="pas-purple-icon">🐙</span> github</div>
              <div><span className="pas-purple-icon">💼</span> linkedin</div>
            </div>
          </div>
          <div className="pas-avatar-wrapper">
            <div className="pas-avatar-circle" style={{ overflow: 'hidden' }}>
              {heading.photoUrl ? (
                <img src={heading.photoUrl} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <span>{heading.initials || fullName.slice(0, 2).toUpperCase()}</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main 2-Column Container */}
      <div className="pas-main-grid">
        {/* Left Column (65%) */}
        <div className="pas-col-left">
          {/* Summary / Profile */}
          {summary.trim() !== '' && (
            <div 
              className={getSectionClass('summary')}
              onClick={() => handleSectionClick('summary')}
            >
              <h2 className="pas-section-title">SUMMARY</h2>
              <p className="pas-body-text">{summary}</p>
            </div>
          )}

          {/* EXPERIENCE */}
          {experience.length > 0 && (
            <div 
              className={getSectionClass('experience')}
              onClick={() => handleSectionClick('experience')}
            >
              <h2 className="pas-section-title">EXPERIENCE</h2>
              {experience.map((exp, idx) => (
                <div key={exp.id || idx} className="pas-exp-item">
                  <strong className="pas-role-title">{exp.role}</strong>
                  <div className="pas-company-name">{exp.company}</div>
                  <div className="pas-meta-row">
                    <span>📅 {exp.duration || 'Sept 2023 - Present'}</span>
                    <span>📍 {heading.location || 'Location'}</span>
                  </div>
                  {exp.details && exp.details.map((d, i) => (
                    <div key={i} className="pas-bullet">• {d}</div>
                  ))}
                  {idx < experience.length - 1 && <hr className="pas-dotted-rule" />}
                </div>
              ))}
            </div>
          )}

          {/* PROJECTS */}
          {projects.length > 0 && (
            <div 
              className={getSectionClass('projects')}
              onClick={() => handleSectionClick('projects')}
            >
              <h2 className="pas-section-title">PROJECTS & RESEARCH</h2>
              {projects.map((proj, idx) => (
                <div key={proj.id || idx} className="pas-exp-item">
                  <strong className="pas-role-title">{proj.title}</strong>
                  {proj.subtitle && <div className="pas-company-name">{proj.subtitle}</div>}
                  {proj.description && <div className="pas-bullet">• {proj.description}</div>}
                  {idx < projects.length - 1 && <hr className="pas-dotted-rule" />}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column (35%) */}
        <div className="pas-col-right">
          {/* MY PHILOSOPHY */}
          <div className="pas-side-block">
            <h2 className="pas-side-title">MY PHILOSOPHY</h2>
            <div className="pas-quote-box">
              “To create value and growth through continuous learning and dedicated engineering excellence.”
            </div>
          </div>

          {/* MOST PROUD OF / ACHIEVEMENTS */}
          {achievements.length > 0 && (
            <div 
              className={getSectionClass('achievements')}
              onClick={() => handleSectionClick('achievements')}
            >
              <div className="pas-side-block">
                <h2 className="pas-side-title">MOST PROUD OF</h2>
                {achievements.map((ach, i) => (
                  <div key={i} className="pas-achievement-item">
                    <span className="pas-ach-icon">🏆</span>
                    <div>
                      <strong>Achievement #{i + 1}</strong>
                      <div className="pas-ach-desc">{ach}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STRENGTHS / SKILLS */}
          {(skills1.length > 0 || skills2.length > 0) && (
            <div 
              className={getSectionClass('skills')}
              onClick={() => handleSectionClick('skills')}
            >
              <div className="pas-side-block">
                <h2 className="pas-side-title">STRENGTHS</h2>
                <div className="pas-tag-wrap">
                  {[...skills1, ...skills2].map((sk, i) => (
                    <span key={i} className="pas-pill-outline">{sk}</span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* LANGUAGES */}
          {languages.length > 0 && (
            <div 
              className={getSectionClass('languages')}
              onClick={() => handleSectionClick('languages')}
            >
              <div className="pas-side-block">
                <h2 className="pas-side-title">LANGUAGES</h2>
                {languages.map((lang, i) => (
                  <div key={i} className="pas-lang-row">
                    <span>{lang}</span>
                    <span className="pas-purple-dots">
                      {[1, 2, 3, 4, 5].map((d) => (
                        <span key={d} className={`pas-dot ${d <= 4 ? 'filled' : ''}`}></span>
                      ))}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* EDUCATION */}
          {academics.length > 0 && (
            <div 
              className={getSectionClass('academics')}
              onClick={() => handleSectionClick('academics')}
            >
              <div className="pas-side-block">
                <h2 className="pas-side-title">EDUCATION</h2>
                {academics.map((edu, i) => (
                  <div key={edu.id || i} className="pas-edu-item">
                    <strong className="pas-edu-degree">{edu.degree}</strong>
                    <div className="pas-company-name">{edu.institution}</div>
                    <div className="pas-edu-date">📅 {edu.duration || '2022 - 2026'}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CERTIFICATIONS */}
          {certifications.length > 0 && (
            <div 
              className={getSectionClass('certifications')}
              onClick={() => handleSectionClick('certifications')}
            >
              <div className="pas-side-block">
                <h2 className="pas-side-title">CERTIFICATIONS</h2>
                {certifications.map((cert, i) => (
                  <div key={i} className="pas-cert-badge">
                    - {cert.title} {cert.issuer ? `(${cert.issuer})` : ''}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* EXTRACURRICULAR */}
          {extracurricular.length > 0 && (
            <div 
              className={getSectionClass('extracurricular')}
              onClick={() => handleSectionClick('extracurricular')}
            >
              <div className="pas-side-block">
                <h2 className="pas-side-title">ACTIVITIES</h2>
                {extracurricular.map((act, i) => (
                  <div key={i} className="pas-bullet">
                    • {typeof act === 'string' ? act : (act.title || JSON.stringify(act))}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* HOBBIES & INTERESTS */}
          {(hobbies.length > 0 || fieldOfInterest.length > 0) && (
            <div 
              className={getSectionClass('hobbies')}
              onClick={() => handleSectionClick('hobbies')}
            >
              <div className="pas-side-block">
                <h2 className="pas-side-title">HOBBIES & INTERESTS</h2>
                {hobbies.length > 0 && (
                  <div className="pas-bullet">
                    • <strong>Hobbies:</strong> {hobbies.map(h => typeof h === 'string' ? h : (h.name || JSON.stringify(h))).join(', ')}
                  </div>
                )}
                {fieldOfInterest.length > 0 && (
                  <div className="pas-bullet">
                    • <strong>Fields of Interest:</strong> {fieldOfInterest.map(f => typeof f === 'string' ? f : (f.name || JSON.stringify(f))).join(', ')}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

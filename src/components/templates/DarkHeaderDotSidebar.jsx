import React from 'react';
import './Templates.css';

export default function DarkHeaderDotSidebar({ data = {}, activeSection = '', onSelectSection, isThumbnail = false }) {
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

  const fullName = heading.fullName || `${heading.firstName || ''} ${heading.surname || ''}`.trim() || 'DR. NICO KRIEGER';

  const renderDotRating = (rating = 4) => {
    return (
      <span className="dhd-dots">
        {[1, 2, 3, 4, 5].map((num) => (
          <span key={num} className={`dhd-dot ${num <= rating ? 'filled' : ''}`}></span>
        ))}
      </span>
    );
  };

  return (
    <div className={`template-sheet-base tmpl-dark-header-dots ${isThumbnail ? 'thumbnail-size' : 'full-size'}`}>
      {/* Top Charcoal Header Banner */}
      <div 
        className={getSectionClass('heading')}
        onClick={() => handleSectionClick('heading')}
      >
        <div className="dhd-top-banner">
          <div className="dhd-banner-left">
            <h1 className="dhd-name">{fullName.toUpperCase()}</h1>
            <p className="dhd-tagline">
              {summary || 'Passionate software engineer & researcher building scalable applications and high-performance algorithms.'}
            </p>
          </div>
          <div className="dhd-banner-right">
            <div className="dhd-avatar-circle" style={{ overflow: 'hidden' }}>
              {heading.photoUrl ? (
                <img src={heading.photoUrl} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <span>{heading.initials || fullName.slice(0, 2).toUpperCase()}</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main 2-Column Split */}
      <div className="dhd-layout-grid">
        {/* Left Column (Grey Background Sidebar) */}
        <div className="dhd-sidebar">
          {/* CONTACT */}
          <div className="dhd-side-section">
            <h2 className="dhd-side-title">CONTACT</h2>
            <div className="dhd-contact-list">
              {heading.email && <div><span className="dhd-icon">✉</span> {heading.email}</div>}
              {heading.phone && <div><span className="dhd-icon">📞</span> {heading.phone}</div>}
              {heading.location && <div><span className="dhd-icon">📍</span> {heading.location}</div>}
              <div><span className="dhd-icon">🌐</span> nicokrieger.com</div>
              <div><span className="dhd-icon">🐙</span> github.com/nico</div>
              <div><span className="dhd-icon">💼</span> linkedin.com/in/nico</div>
            </div>
          </div>

          {/* SKILLS WITH RATING DOTS */}
          <div 
            className={getSectionClass('skills')}
            onClick={() => handleSectionClick('skills')}
          >
            <div className="dhd-side-section">
              <h2 className="dhd-side-title">SKILLS</h2>
              {skills1.length > 0 && (
                <div className="dhd-skill-group">
                  <div className="dhd-skill-category">Programming</div>
                  {skills1.map((sk, i) => (
                    <div key={i} className="dhd-skill-row">
                      <span>{sk}</span>
                      {renderDotRating((i % 2 === 0) ? 5 : 4)}
                    </div>
                  ))}
                </div>
              )}

              {skills2.length > 0 && (
                <div className="dhd-skill-group">
                  <div className="dhd-skill-category">Software & Tools</div>
                  {skills2.map((sk, i) => (
                    <div key={i} className="dhd-skill-row">
                      <span>{sk}</span>
                      {renderDotRating((i % 2 === 0) ? 4 : 5)}
                    </div>
                  ))}
                </div>
              )}

              {languages.length > 0 && (
                <div className="dhd-skill-group">
                  <div className="dhd-skill-category">Languages</div>
                  {languages.map((lang, i) => (
                    <div key={i} className="dhd-skill-row">
                      <span>{lang}</span>
                      {renderDotRating(5 - (i % 5))}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* CERTIFICATIONS */}
          {certifications.length > 0 && (
            <div 
              className={getSectionClass('certifications')}
              onClick={() => handleSectionClick('certifications')}
            >
              <div className="dhd-side-section">
                <h2 className="dhd-side-title">CERTIFICATES</h2>
                {certifications.map((cert, i) => (
                  <div key={i} className="dhd-cert-item">
                    <strong>{cert.title}</strong>
                    {cert.issuer && <div className="dhd-cert-sub">{cert.issuer}</div>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column (Main Area) */}
        <div className="dhd-main-content">
          {/* ABOUT THIS RESUME / SUMMARY */}
          {summary.trim() !== '' && (
            <div 
              className={getSectionClass('summary')}
              onClick={() => handleSectionClick('summary')}
            >
              <h2 className="dhd-main-title">ABOUT THIS RESUME</h2>
              <p className="dhd-main-text">{summary}</p>
            </div>
          )}

          {/* WORK HISTORY */}
          {experience.length > 0 && (
            <div 
              className={getSectionClass('experience')}
              onClick={() => handleSectionClick('experience')}
            >
              <h2 className="dhd-main-title">⚙ WORK HISTORY</h2>
              {experience.map((exp, idx) => (
                <div key={exp.id || idx} className="dhd-exp-item">
                  <div className="dhd-exp-header">
                    <div>
                      <div className="dhd-exp-date">📅 {exp.duration || '01/2020 - Present'}</div>
                      <div className="dhd-exp-loc">📍 {exp.company}</div>
                    </div>
                    <strong className="dhd-exp-role">{exp.role}</strong>
                  </div>
                  {exp.details && exp.details.map((d, i) => (
                    <div key={i} className="dhd-exp-detail">• {d}</div>
                  ))}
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
              <h2 className="dhd-main-title">🚀 PROJECTS</h2>
              {projects.map((proj, idx) => (
                <div key={proj.id || idx} className="dhd-exp-item">
                  <div className="dhd-exp-header">
                    <div>
                      {proj.duration && <div className="dhd-exp-date">📅 {proj.duration}</div>}
                    </div>
                    <strong className="dhd-exp-role">{proj.title}</strong>
                  </div>
                  {proj.subtitle && <div className="dhd-exp-loc">{proj.subtitle}</div>}
                  {proj.description && <div className="dhd-exp-detail">• {proj.description}</div>}
                </div>
              ))}
            </div>
          )}

          {/* EDUCATION */}
          {academics.length > 0 && (
            <div 
              className={getSectionClass('academics')}
              onClick={() => handleSectionClick('academics')}
            >
              <h2 className="dhd-main-title">🎓 EDUCATION</h2>
              {academics.map((edu, idx) => (
                <div key={edu.id || idx} className="dhd-exp-item">
                  <div className="dhd-exp-header">
                    <div>
                      <div className="dhd-exp-date">📅 {edu.duration || '2022 - 2026'}</div>
                      <div className="dhd-exp-loc">📍 {edu.institution}</div>
                    </div>
                    <strong className="dhd-exp-role">{edu.degree}</strong>
                  </div>
                  {edu.details && edu.details.map((d, i) => (
                    <div key={i} className="dhd-exp-detail">• {d}</div>
                  ))}
                </div>
              ))}
            </div>
          )}

          {/* ACHIEVEMENTS */}
          {achievements.length > 0 && (
            <div 
              className={getSectionClass('achievements')}
              onClick={() => handleSectionClick('achievements')}
            >
              <h2 className="dhd-main-title">🏆 ACHIEVEMENTS & AWARDS</h2>
              {achievements.map((ach, idx) => (
                <div key={idx} className="dhd-exp-detail">🏆 {ach}</div>
              ))}
            </div>
          )}

          {/* EXTRACURRICULAR */}
          {extracurricular.length > 0 && (
            <div 
              className={getSectionClass('extracurricular')}
              onClick={() => handleSectionClick('extracurricular')}
            >
              <h2 className="dhd-main-title">🌟 EXTRACURRICULAR ACTIVITIES</h2>
              {extracurricular.map((act, idx) => (
                <div key={idx} className="dhd-exp-detail">• {act}</div>
              ))}
            </div>
          )}

          {/* GENERAL SKILLS & INTERESTS TAGS */}
          {(fieldOfInterest.length > 0 || hobbies.length > 0) && (
            <div 
              className={getSectionClass('fieldOfInterest')}
              onClick={() => handleSectionClick('fieldOfInterest')}
            >
              <h2 className="dhd-main-title">GENERAL SKILLS & INTERESTS</h2>
              <div className="dhd-tag-container">
                {fieldOfInterest.map((tag, i) => (
                  <span key={i} className="dhd-pill-tag">{tag}</span>
                ))}
                {hobbies.map((hob, i) => (
                  <span key={i} className="dhd-pill-tag">{hob}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

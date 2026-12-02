import React from 'react';
import './Templates.css';

export default function VibrantBlueInfographic({ data = {}, activeSection = '', onSelectSection, isThumbnail = false }) {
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

  const fullName = heading.fullName || `${heading.firstName || ''} ${heading.surname || ''}`.trim() || 'GRANT MORGAN';

  return (
    <div className={`template-sheet-base tmpl-vibrant-blue-infographic ${isThumbnail ? 'thumbnail-size' : 'full-size'}`}>
      {/* Top Header Flex */}
      <div 
        className={getSectionClass('heading')}
        onClick={() => handleSectionClick('heading')}
      >
        <div className="vbi-header-flex">
          <div className="vbi-header-left">
            <h1 className="vbi-name">{fullName.toUpperCase()}</h1>
            <div className="vbi-subtitle">{fieldOfInterest[0] || 'Scientist & Software Engineer'}</div>
            <div className="vbi-contact-row">
              {heading.email && <span>✉️ {heading.email}</span>}
              {heading.location && <span>📍 {heading.location}</span>}
              {heading.phone && <span>📞 {heading.phone}</span>}
              <span>🌐 portfolio-site.com</span>
              <span>💼 linkedin.com/in/grantmorgan</span>
            </div>
          </div>
          <div className="vbi-avatar-wrapper">
            <div className="vbi-avatar-circle">
              {heading.photoUrl ? (
                <img src={heading.photoUrl} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <span>{heading.initials || fullName.slice(0, 2).toUpperCase()}</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main 2-Column Grid */}
      <div className="vbi-main-grid">
        {/* Left Column (65%) */}
        <div className="vbi-col-left">
          {/* Summary */}
          {summary.trim() !== '' && (
            <div 
              className={getSectionClass('summary')}
              onClick={() => handleSectionClick('summary')}
            >
              <h2 className="vbi-section-title">SUMMARY</h2>
              <p className="vbi-body-text">{summary}</p>
            </div>
          )}

          {/* EXPERIENCE */}
          {experience.length > 0 && (
            <div 
              className={getSectionClass('experience')}
              onClick={() => handleSectionClick('experience')}
            >
              <h2 className="vbi-section-title">EXPERIENCE</h2>
              {experience.map((exp, idx) => (
                <div key={exp.id || idx} className="vbi-exp-block">
                  <strong className="vbi-role-title">{exp.role}</strong>
                  <div className="vbi-company-name">{exp.company}</div>
                  <div className="vbi-meta-row">
                    <span>📅 {exp.duration || 'Fall 2024 – Ongoing'}</span>
                    <span>📍 {heading.location || 'Merced, CA'}</span>
                  </div>
                  {exp.details && exp.details.map((d, i) => (
                    <div key={i} className="vbi-bullet">• {d}</div>
                  ))}
                  {idx < experience.length - 1 && <hr className="vbi-dotted-rule" />}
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
              <h2 className="vbi-section-title">PROJECTS</h2>
              {projects.map((proj, idx) => (
                <div key={proj.id || idx} className="vbi-exp-block">
                  <strong className="vbi-role-title">{proj.title}</strong>
                  {proj.subtitle && <div className="vbi-company-name">{proj.subtitle}</div>}
                  {proj.description && <div className="vbi-bullet">• {proj.description}</div>}
                </div>
              ))}
            </div>
          )}

          {/* A DAY OF MY LIFE INFOGRAPHIC */}
          <div className="vbi-chart-section">
            <h2 className="vbi-section-title">A DAY OF MY LIFE</h2>
            <div className="vbi-donut-container">
              <div className="vbi-donut-chart">
                <div className="vbi-donut-hole"></div>
              </div>
              <div className="vbi-chart-labels">
                <div>• Programming & Hacking</div>
                <div>• Group Study Sessions</div>
                <div>• Presenting Research</div>
                <div>• Sleeping & dreaming</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (35%) */}
        <div className="vbi-col-right">
          {/* LIFE PHILOSOPHY */}
          <div className="vbi-side-block">
            <h2 className="vbi-side-title">LIFE PHILOSOPHY</h2>
            <div className="vbi-quote-box">
              “Quality is not an act; it is a habit.”
            </div>
          </div>

          {/* MOST PROUD OF */}
          {achievements.length > 0 && (
            <div 
              className={getSectionClass('achievements')}
              onClick={() => handleSectionClick('achievements')}
            >
              <div className="vbi-side-block">
                <h2 className="vbi-side-title">MOST PROUD OF</h2>
                {achievements.map((ach, i) => (
                  <div key={i} className="vbi-ach-row">
                    <span className="vbi-ach-icon">🏆</span>
                    <div>
                      <strong>Key Achievement #{i + 1}</strong>
                      <div className="vbi-ach-desc">{ach}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STRENGTHS */}
          {(skills1.length > 0 || skills2.length > 0) && (
            <div 
              className={getSectionClass('skills')}
              onClick={() => handleSectionClick('skills')}
            >
              <div className="vbi-side-block">
                <h2 className="vbi-side-title">STRENGTHS</h2>
                <div className="vbi-tag-wrap">
                  {[...skills1, ...skills2].map((sk, i) => (
                    <span key={i} className="vbi-pill-outline">{sk}</span>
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
              <div className="vbi-side-block">
                <h2 className="vbi-side-title">LANGUAGES</h2>
                {languages.map((lang, i) => (
                  <div key={i} className="vbi-lang-row">
                    <span>{lang}</span>
                    <span className="vbi-blue-dots">
                      {[1, 2, 3, 4, 5].map((d) => (
                        <span key={d} className={`vbi-dot ${d <= 4 ? 'filled' : ''}`}></span>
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
              <div className="vbi-side-block">
                <h2 className="vbi-side-title">EDUCATION</h2>
                {academics.map((edu, i) => (
                  <div key={edu.id || i} className="vbi-edu-item">
                    <strong className="vbi-edu-degree">{edu.degree}</strong>
                    <div className="vbi-company-name">{edu.institution}</div>
                    <div className="vbi-edu-date">📅 {edu.duration || 'Fall 2022 - Ongoing'}</div>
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
              <div className="vbi-side-block">
                <h2 className="vbi-side-title">CERTIFICATIONS</h2>
                {certifications.map((c, i) => (
                  <div key={i} className="vbi-edu-item">
                    <strong className="vbi-edu-degree">{c.title}</strong>
                    <div className="vbi-company-name">{c.issuer}</div>
                    {c.date && <div className="vbi-edu-date">📅 {c.date}</div>}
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
              <div className="vbi-side-block">
                <h2 className="vbi-side-title">ACTIVITIES</h2>
                {extracurricular.map((act, i) => (
                  <div key={i} className="vbi-bullet">
                    • {typeof act === 'string' ? act : (act.title || JSON.stringify(act))}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* HOBBIES & FIELDS OF INTEREST */}
          {(hobbies.length > 0 || fieldOfInterest.length > 0) && (
            <div 
              className={getSectionClass('hobbies')}
              onClick={() => handleSectionClick('hobbies')}
            >
              <div className="vbi-side-block">
                <h2 className="vbi-side-title">HOBBIES & INTERESTS</h2>
                {hobbies.length > 0 && (
                  <div className="vbi-bullet">
                    • <strong>Hobbies:</strong> {hobbies.map(h => typeof h === 'string' ? h : (h.name || JSON.stringify(h))).join(', ')}
                  </div>
                )}
                {fieldOfInterest.length > 0 && (
                  <div className="vbi-bullet">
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

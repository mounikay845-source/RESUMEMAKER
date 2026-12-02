import React from 'react';
import './Templates.css';

export default function ModernTwoColumnSans({ data = {}, activeSection = '', onSelectSection, isThumbnail = false }) {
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

  const firstName = heading.firstName || 'Christopher';
  const surname = heading.surname || 'Liow';
  const fullName = heading.fullName || `${firstName} ${surname}`.trim();

  return (
    <div className={`template-sheet-base tmpl-modern-twocol-sans ${isThumbnail ? 'thumbnail-size' : 'full-size'}`}>
      {/* Top Header */}
      <div 
        className={getSectionClass('heading')}
        onClick={() => handleSectionClick('heading')}
      >
        <div className="mts-top-meta">
          <span>Last Updated on October 2026</span>
        </div>
        <div className="mts-name-row">
          <span className="mts-name-light">{firstName}</span>
          <span className="mts-name-bold">{surname}</span>
        </div>
        <div className="mts-contact-row">
          {heading.email && <span className="mts-cyan-box">✉️ {heading.email}</span>}
          {heading.phone && <span className="mts-phone">| 📞 {heading.phone}</span>}
          {heading.location && <span className="mts-phone">| 📍 {heading.location}</span>}
          <span className="mts-phone">| 🌐 portfolio</span>
        </div>
        <hr className="mts-header-divider" />
      </div>

      {/* Main 2-Column Container */}
      <div className="mts-columns-wrapper">
        {/* Left Column (35%) */}
        <div className="mts-col-left">
          {/* EDUCATION */}
          {academics.length > 0 && (
            <div 
              className={getSectionClass('academics')}
              onClick={() => handleSectionClick('academics')}
            >
              <div className="mts-sidebar-title">EDUCATION</div>
              {academics.map((edu, idx) => (
                <div key={edu.id || idx} className="mts-sidebar-item">
                  <strong className="mts-bold-heading">{edu.institution.toUpperCase()}</strong>
                  <div className="mts-sub-bold">{edu.degree.toUpperCase()}</div>
                  {edu.duration && <div className="mts-muted-text">Expected {edu.duration}</div>}
                  {edu.location && <div className="mts-muted-text">{edu.location}</div>}
                </div>
              ))}
            </div>
          )}

          {/* COURSEWORK & FIELD OF INTEREST */}
          {fieldOfInterest.length > 0 && (
            <div 
              className={getSectionClass('fieldOfInterest')}
              onClick={() => handleSectionClick('fieldOfInterest')}
            >
              <div className="mts-sidebar-title">COURSEWORK</div>
              {fieldOfInterest.map((field, i) => (
                <div key={i} className="mts-sidebar-bullet">• {field}</div>
              ))}
            </div>
          )}

          {/* SKILLS & PROGRAMMING */}
          {(skills1.length > 0 || skills2.length > 0) && (
            <div 
              className={getSectionClass('skills')}
              onClick={() => handleSectionClick('skills')}
            >
              <div className="mts-sidebar-title">SKILLS</div>
              {skills1.length > 0 && (
                <div className="mts-skill-sub">
                  <strong>PROGRAMMING</strong>
                  <div className="mts-muted-text">{skills1.join(' • ')}</div>
                </div>
              )}
              {skills2.length > 0 && (
                <div className="mts-skill-sub" style={{ marginTop: '8px' }}>
                  <strong>TOOLS/APPLICATIONS</strong>
                  <div className="mts-muted-text">{skills2.join(' • ')}</div>
                </div>
              )}
            </div>
          )}

          {/* LANGUAGES */}
          {languages.length > 0 && (
            <div 
              className={getSectionClass('languages')}
              onClick={() => handleSectionClick('languages')}
            >
              <div className="mts-sidebar-title">LANGUAGES</div>
              <div className="mts-muted-text">{languages.join(' • ')}</div>
            </div>
          )}

          {/* LINKS */}
          <div 
            className={getSectionClass('hobbies')}
            onClick={() => handleSectionClick('hobbies')}
          >
            <div className="mts-sidebar-title">LINKS</div>
            <div className="mts-muted-text">🐙 Github: github.com</div>
            <div className="mts-muted-text">💼 LinkedIn: linkedin.com</div>
            <div className="mts-muted-text">🌐 Portfolio: portfolio.com</div>
            {hobbies.length > 0 && (
              <div style={{ marginTop: '6px' }}>
                <div className="mts-sidebar-title" style={{ marginTop: '12px' }}>INTERESTS</div>
                <div className="mts-muted-text">{hobbies.join(' • ')}</div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column (65%) */}
        <div className="mts-col-right">
          {/* Summary */}
          {summary.trim() !== '' && (
            <div 
              className={getSectionClass('summary')}
              onClick={() => handleSectionClick('summary')}
            >
              <div className="mts-main-title">SUMMARY</div>
              <p className="mts-body-text">{summary}</p>
            </div>
          )}

          {/* EXPERIENCE */}
          {experience.length > 0 && (
            <div 
              className={getSectionClass('experience')}
              onClick={() => handleSectionClick('experience')}
            >
              <div className="mts-main-title">EXPERIENCE</div>
              {experience.map((exp, idx) => (
                <div key={exp.id || idx} className="mts-exp-block">
                  <div className="mts-exp-header">
                    <strong>{exp.company.toUpperCase()}</strong> | <span className="mts-role-title">{exp.role.toUpperCase()}</span>
                  </div>
                  <div className="mts-exp-meta">
                    {exp.duration} | {heading.location || 'Location'}
                  </div>
                  {exp.details && exp.details.map((d, i) => (
                    <div key={i} className="mts-exp-bullet">• {d}</div>
                  ))}
                </div>
              ))}
            </div>
          )}

          {/* DESIGN EXPERIENCE / PROJECTS */}
          {projects.length > 0 && (
            <div 
              className={getSectionClass('projects')}
              onClick={() => handleSectionClick('projects')}
            >
              <div className="mts-main-title">PROJECTS & DESIGN EXPERIENCE</div>
              {projects.map((proj, idx) => (
                <div key={proj.id || idx} className="mts-exp-block">
                  <div className="mts-exp-header">
                    <strong>{proj.title.toUpperCase()}</strong>
                  </div>
                  {proj.subtitle && <div className="mts-exp-meta">{proj.subtitle}</div>}
                  {proj.description && <div className="mts-exp-bullet">• {proj.description}</div>}
                  {proj.duration && <div className="mts-exp-bullet">• {proj.duration}</div>}
                </div>
              ))}
            </div>
          )}

          {/* HONORS & AWARDS & CERTIFICATIONS */}
          {(achievements.length > 0 || certifications.length > 0) && (
            <div 
              className={getSectionClass('achievements')}
              onClick={() => handleSectionClick('achievements')}
            >
              <div className="mts-main-title">HONORS / AWARDS & CERTIFICATIONS</div>
              {achievements.map((ach, i) => (
                <div key={i} className="mts-exp-bullet">
                  • {typeof ach === 'string' ? ach : (ach.title || JSON.stringify(ach))}
                </div>
              ))}
              {certifications.map((c, i) => (
                <div key={i} className="mts-exp-bullet">
                  • {c.title} {c.issuer ? `(${c.issuer})` : ''} {c.date ? `[${c.date}]` : ''}
                </div>
              ))}
            </div>
          )}

          {/* EXTRACURRICULAR */}
          {extracurricular.length > 0 && (
            <div 
              className={getSectionClass('extracurricular')}
              onClick={() => handleSectionClick('extracurricular')}
            >
              <div className="mts-main-title">EXTRACURRICULAR ACTIVITIES</div>
              {extracurricular.map((act, i) => (
                <div key={i} className="mts-exp-bullet">
                  • {typeof act === 'string' ? act : (act.title || JSON.stringify(act))}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

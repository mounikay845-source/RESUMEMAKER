import React from 'react';
import './Templates.css';

export default function SerifTwoColIconHobbies({ data = {}, activeSection = '', onSelectSection, isThumbnail = false }) {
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

  const fullName = heading.fullName || `${heading.firstName || 'John'} ${heading.surname || 'Doe'}`.trim();

  return (
    <div className={`template-sheet-base tmpl-serif-twocol-icon-hobbies ${isThumbnail ? 'thumbnail-size' : 'full-size'}`}>
      {/* Header */}
      <div 
        className={getSectionClass('heading')}
        onClick={() => handleSectionClick('heading')}
      >
        <div className="stcih-header">
          <div className="stcih-header-info">
            <h1 className="stcih-name">{fullName}</h1>
            <div className="stcih-contact-row">
              {heading.email && <span>✉️ {heading.email}</span>}
              {heading.phone && <span> • 📞 +{heading.phone.startsWith('+') ? heading.phone.slice(1) : heading.phone}</span>}
              {heading.portfolio && <span> • 🌐 {heading.portfolio}</span>}
              {heading.location && <span> • 📍 {heading.location}</span>}
              {heading.github && <span> • 🐙 {heading.github}</span>}
            </div>
          </div>
          
          <div className="stcih-photo-container">
            {heading.photoUrl ? (
              <img src={heading.photoUrl} alt="Avatar" className="stcih-photo-img" />
            ) : (
              <div className="stcih-photo-placeholder">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="#aaa">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                </svg>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Two-Column Body */}
      <div className="stcih-grid">
        {/* Left Column */}
        <div className="stcih-col">
          {/* EXPERIENCE */}
          {experience.length > 0 && (
            <div 
              className={getSectionClass('experience')}
              onClick={() => handleSectionClick('experience')}
            >
              <h2 className="stcih-sec-title">EXPERIENCE</h2>
              {experience.map((exp, idx) => (
                <div key={exp.id || idx} className="stcih-entry">
                  <div className="stcih-entry-bullet">• <strong>{exp.company}</strong></div>
                  <div className="stcih-entry-sub">{exp.role} — <em>{exp.location || 'San Francisco, CA'}</em></div>
                  {exp.details && exp.details.map((d, i) => (
                    <div key={i} className="stcih-detail-text">{d}</div>
                  ))}
                  {exp.duration && <div className="stcih-italic-date">{exp.duration}</div>}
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
              <h2 className="stcih-sec-title">EDUCATION</h2>
              {academics.map((edu, idx) => (
                <div key={edu.id || idx} className="stcih-entry">
                  <div className="stcih-entry-bullet">• <strong>{edu.degree}</strong></div>
                  <div className="stcih-entry-sub">{edu.institution}</div>
                  {edu.duration && <div className="stcih-italic-date">{edu.duration}</div>}
                </div>
              ))}
            </div>
          )}

          {/* AWARDS & RECOGNITION */}
          {achievements.length > 0 && (
            <div 
              className={getSectionClass('achievements')}
              onClick={() => handleSectionClick('achievements')}
            >
              <h2 className="stcih-sec-title">AWARDS & RECOGNITION</h2>
              {achievements.map((ach, idx) => (
                <div key={idx} className="stcih-entry">
                  <div className="stcih-entry-bullet">
                    • <strong>{typeof ach === 'string' ? ach : (ach.title || JSON.stringify(ach))}</strong>
                  </div>
                  {typeof ach === 'object' && ach.year && <div className="stcih-italic-date">{ach.year}</div>}
                </div>
              ))}
            </div>
          )}

          {/* CERTIFICATIONS */}
          {certifications.length > 0 && (
            <div 
              className={getSectionClass('certifications')}
              onClick={() => handleSectionClick('certifications')}
            >
              <h2 className="stcih-sec-title">CERTIFICATIONS</h2>
              {certifications.map((c, idx) => (
                <div key={idx} className="stcih-entry">
                  <div className="stcih-entry-bullet">• <strong>{c.title}</strong></div>
                  <div className="stcih-entry-sub">{c.issuer} {c.date ? `(${c.date})` : ''}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column */}
        <div className="stcih-col">
          {/* SKILLS */}
          {(skills1.length > 0 || skills2.length > 0 || languages.length > 0) && (
            <div 
              className={getSectionClass('skills')}
              onClick={() => handleSectionClick('skills')}
            >
              <h2 className="stcih-sec-title">SKILLS & LANGUAGES</h2>
              {skills1.length > 0 && (
                <div className="stcih-skill-block">
                  <div className="stcih-skill-head">• <strong>Technologies</strong></div>
                  <div className="stcih-skill-body">{skills1.join(', ')}</div>
                </div>
              )}
              {skills2.length > 0 && (
                <div className="stcih-skill-block">
                  <div className="stcih-skill-head">• <strong>Patterns & Practices</strong></div>
                  <div className="stcih-skill-body">{skills2.join(', ')}</div>
                </div>
              )}
              {languages.length > 0 && (
                <div className="stcih-skill-block">
                  <div className="stcih-skill-head">• <strong>Languages</strong></div>
                  <div className="stcih-skill-body">{languages.map(l => typeof l === 'string' ? l : (l.language || l.name || JSON.stringify(l))).join(', ')}</div>
                </div>
              )}
              {fieldOfInterest.length > 0 && (
                <div className="stcih-skill-block">
                  <div className="stcih-skill-head">• <strong>Project Management & Domain</strong></div>
                  <div className="stcih-skill-body">{fieldOfInterest.join(', ')}</div>
                </div>
              )}
            </div>
          )}

          {/* PROJECTS */}
          {projects.length > 0 && (
            <div 
              className={getSectionClass('projects')}
              onClick={() => handleSectionClick('projects')}
            >
              <h2 className="stcih-sec-title">PROJECTS</h2>
              {projects.map((proj, idx) => (
                <div key={proj.id || idx} className="stcih-entry">
                  <div className="stcih-entry-bullet">
                    • <strong>{proj.title}</strong> {proj.link ? <span className="stcih-link-text">[{proj.link}]</span> : ''}
                  </div>
                  {proj.description && <div className="stcih-detail-text">{proj.description}</div>}
                  {proj.techStack && <div className="stcih-tech-line">{proj.techStack}</div>}
                </div>
              ))}
            </div>
          )}

          {/* OTHER HIGHLIGHTS */}
          {(summary || extracurricular.length > 0) && (
            <div 
              className={getSectionClass('summary')}
              onClick={() => handleSectionClick('summary')}
            >
              <h2 className="stcih-sec-title">OTHER HIGHLIGHTS</h2>
              {summary && <div className="stcih-entry-bullet">• {summary}</div>}
              {extracurricular.map((item, idx) => (
                <div key={idx} className="stcih-entry-bullet">
                  • {typeof item === 'string' ? item : (item.title || JSON.stringify(item))}
                </div>
              ))}
            </div>
          )}

          {/* HOBBIES & INTERESTS (Icon Cards + Dynamic) */}
          {(hobbies.length > 0) && (
            <div 
              className={getSectionClass('hobbies')}
              onClick={() => handleSectionClick('hobbies')}
            >
              <h2 className="stcih-sec-title">HOBBIES & INTERESTS</h2>
              <div className="stcih-hobbies-grid">
                {hobbies.map((h, i) => (
                  <div key={i} className="stcih-hobby-card">
                    <div className="stcih-hobby-icon">💡</div>
                    <div className="stcih-hobby-label">{typeof h === 'string' ? h : (h.name || JSON.stringify(h))}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

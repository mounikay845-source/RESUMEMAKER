import React from 'react';
import './Templates.css';

export default function BlueHeadingSplit({ data = {}, activeSection = '', onSelectSection, isThumbnail = false }) {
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

  const fullName = heading.fullName || `${heading.firstName || ''} ${heading.surname || ''}`.trim() || 'Your Name';

  return (
    <div className={`template-sheet-base tmpl-blue-heading-split ${isThumbnail ? 'thumbnail-size' : 'full-size'}`}>
      {/* Header */}
      <div 
        className={getSectionClass('heading')}
        onClick={() => handleSectionClick('heading')}
      >
        <div className="bhs-header">
          <h1 className="bhs-name">{fullName}</h1>
          <div className="bhs-contact-lines">
            {heading.email && (
              <div>
                <span className="bhs-contact-label">✉️ Gmail : </span>
                <span className="bhs-contact-link">{heading.email}</span>
              </div>
            )}
            {heading.phone && (
              <div>
                <span className="bhs-contact-label">📞 Contact : </span>
                <span>+{heading.phone.startsWith('+') ? heading.phone.slice(1) : heading.phone}</span>
              </div>
            )}
            {heading.location && (
              <div>
                <span className="bhs-contact-label">📍 Location : </span>
                <span>{heading.location}</span>
              </div>
            )}
            <div>
              <span className="bhs-contact-label">🌐 Portfolio : </span>
              <span className="bhs-contact-link">portfolio-link.com</span>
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
          <h2 className="bhs-section-title">SUMMARY</h2>
          <p className="bhs-summary-text">{summary}</p>
        </div>
      )}

      {/* Main Two-Column Layout */}
      <div className="bhs-grid">
        {/* Left Column */}
        <div className="bhs-col-left">
          {/* EDUCATION */}
          {academics.length > 0 && (
            <div 
              className={getSectionClass('academics')}
              onClick={() => handleSectionClick('academics')}
            >
              <h2 className="bhs-section-title">EDUCATION</h2>
              {academics.map((edu, idx) => (
                <div key={edu.id || idx} className="bhs-item">
                  <div className="bhs-item-header">
                    <strong>{edu.institution || 'Institution Name'}</strong> — <span>{edu.degree || 'Degree'}</span>
                  </div>
                  {edu.duration && <div className="bhs-item-date">from {edu.duration}</div>}
                  {edu.details && edu.details.map((d, i) => (
                    <div key={i} className="bhs-sub-detail">{d}</div>
                  ))}
                </div>
              ))}
            </div>
          )}

          {/* EXPERIENCE */}
          {experience.length > 0 && (
            <div 
              className={getSectionClass('experience')}
              onClick={() => handleSectionClick('experience')}
            >
              <h2 className="bhs-section-title">EXPERIENCE</h2>
              {experience.map((exp, idx) => (
                <div key={exp.id || idx} className="bhs-item">
                  <div className="bhs-item-title">{exp.role || exp.company}</div>
                  {exp.duration && <div className="bhs-item-date">from {exp.duration}</div>}
                  {exp.details && exp.details.map((d, i) => (
                    <div key={i} className="bhs-bullet-line">• {d}</div>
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
              <h2 className="bhs-section-title">PROJECTS</h2>
              {projects.map((proj, idx) => (
                <div key={proj.id || idx} className="bhs-item">
                  <div className="bhs-item-title">
                    {proj.title} {proj.subtitle ? `— (${proj.subtitle})` : ''}
                  </div>
                  {proj.description && <div className="bhs-bullet-line">{proj.description}</div>}
                  {proj.duration && <div className="bhs-sub-detail">Duration: {proj.duration}</div>}
                  {proj.link && (
                    <div className="bhs-project-link">
                      <span className="bhs-contact-link">({proj.link})</span>
                    </div>
                  )}
                  {proj.techStack && (
                    <div className="bhs-sub-detail">Tech stacks used: {proj.techStack}</div>
                  )}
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
              <h2 className="bhs-section-title">EXTRACURRICULAR</h2>
              {extracurricular.map((item, idx) => (
                <div key={idx} className="bhs-bullet-line">
                  • {typeof item === 'string' ? item : (item.title || JSON.stringify(item))}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column */}
        <div className="bhs-col-right">
          {/* SKILLS */}
          {(skills1.length > 0 || skills2.length > 0 || languages.length > 0 || fieldOfInterest.length > 0) && (
            <div 
              className={getSectionClass('skills')}
              onClick={() => handleSectionClick('skills')}
            >
              <h2 className="bhs-section-title">SKILLS & COMPETENCIES</h2>
              <div className="bhs-skills-group">
                {skills1.length > 0 && (
                  <div className="bhs-skill-line">
                    <span>Experienced :</span> <br />
                    <strong>{skills1.join(', ')}.</strong>
                  </div>
                )}
                {skills2.length > 0 && (
                  <div className="bhs-skill-line">
                    <span>Intermediate :</span> <br />
                    <strong>{skills2.join(', ')}.</strong>
                  </div>
                )}
                {languages.length > 0 && (
                  <div className="bhs-skill-line">
                    <span>Languages :</span> <br />
                    <strong>{languages.map(l => typeof l === 'string' ? l : (l.language || l.name || JSON.stringify(l))).join(', ')}.</strong>
                  </div>
                )}
                {fieldOfInterest.length > 0 && (
                  <div className="bhs-skill-line">
                    <span>Areas of Interest :</span> <br />
                    <span>{fieldOfInterest.map(f => typeof f === 'string' ? f : (f.name || JSON.stringify(f))).join(', ')}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TOOLS & CERTIFICATIONS */}
          {certifications.length > 0 && (
            <div 
              className={getSectionClass('certifications')}
              onClick={() => handleSectionClick('certifications')}
            >
              <h2 className="bhs-section-title">TOOLS & CERTIFICATIONS</h2>
              {certifications.map((cert, i) => (
                <div key={cert.id || i} className="bhs-skill-line">
                  <strong>{cert.title}</strong> {cert.issuer ? `(${cert.issuer})` : ''}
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
              <h2 className="bhs-section-title">ACHIEVEMENTS</h2>
              {achievements.map((ach, idx) => (
                <div key={idx} className="bhs-item">
                  <strong>Achievement {idx + 1}</strong>
                  <div className="bhs-sub-detail">
                    {typeof ach === 'string' ? ach : (ach.title || JSON.stringify(ach))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* LINKS / HOBBIES */}
          {(hobbies.length > 0 || heading.email) && (
            <div 
              className={getSectionClass('hobbies')}
              onClick={() => handleSectionClick('hobbies')}
            >
              <h2 className="bhs-section-title">LINKS & INTERESTS</h2>
              <div className="bhs-link-item">
                GitHub : <span className="bhs-contact-link">github.com</span>
              </div>
              <div className="bhs-link-item">
                LinkedIn: <span className="bhs-contact-link">linkedin.com</span>
              </div>
              {hobbies.length > 0 && (
                <div style={{ marginTop: '8px' }}>
                  <strong>Hobbies:</strong> {hobbies.map(h => typeof h === 'string' ? h : (h.name || JSON.stringify(h))).join(', ')}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

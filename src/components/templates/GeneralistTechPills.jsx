import React from 'react';
import './Templates.css';

export default function GeneralistTechPills({ data = {}, activeSection = '', onSelectSection, isThumbnail = false }) {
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

  const firstName = heading.firstName || 'John';
  const surname = heading.surname || 'Doe';
  const fullName = heading.fullName || `${firstName} ${surname}`;
  const title = heading.title || 'Generalist Software Engineer';

  return (
    <div className={`template-sheet-base tmpl-generalist-tech-pills ${isThumbnail ? 'thumbnail-size' : 'full-size'}`}>
      {/* Header */}
      <div 
        className={getSectionClass('heading')}
        onClick={() => handleSectionClick('heading')}
      >
        <div className="gtp-header">
          <div className="gtp-header-left">
            {heading.photoUrl && (
              <div className="gtp-photo-frame">
                <img src={heading.photoUrl} alt="Profile" className="gtp-photo-img" />
              </div>
            )}
            <div>
              <h1 className="gtp-name-stacked">
                <span className="gtp-firstname">{firstName}</span>
                <span className="gtp-surname">{surname}</span>
              </h1>
              <div className="gtp-job-title">{title}</div>
            </div>
          </div>
          
          <div className="gtp-header-right">
            {heading.email && (
              <div className="gtp-contact-item">
                <span className="gtp-contact-label">Email</span> 
                <span className="gtp-contact-val">✉️ {heading.email}</span>
              </div>
            )}
            {heading.phone && (
              <div className="gtp-contact-item">
                <span className="gtp-contact-label">Phone</span> 
                <span className="gtp-contact-val">📞 +{heading.phone.startsWith('+') ? heading.phone.slice(1) : heading.phone}</span>
              </div>
            )}
            {heading.location && (
              <div className="gtp-contact-item">
                <span className="gtp-contact-label">Location</span> 
                <span className="gtp-contact-val">📍 {heading.location}</span>
              </div>
            )}
            <div className="gtp-contact-item">
              <span className="gtp-contact-label">Github</span> 
              <span className="gtp-contact-val">🐙 {heading.github || 'github.com/profile'}</span>
            </div>
            <div className="gtp-contact-item">
              <span className="gtp-contact-label">Website</span> 
              <span className="gtp-contact-val">🌐 {heading.portfolio || 'myportfolio.io'}</span>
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
          <div className="gtp-sec-header">
            <span className="gtp-sec-icon">📝</span>
            <h2 className="gtp-sec-title">SUMMARY</h2>
          </div>
          <p className="gtp-summary-text">{summary}</p>
        </div>
      )}

      {/* 2 Column Main Layout */}
      <div className="gtp-grid">
        {/* Left Column */}
        <div className="gtp-col">
          {/* WORK / EXPERIENCE */}
          {experience.length > 0 && (
            <div 
              className={getSectionClass('experience')}
              onClick={() => handleSectionClick('experience')}
            >
              <div className="gtp-sec-header">
                <span className="gtp-sec-icon">💼</span>
                <h2 className="gtp-sec-title">WORK</h2>
              </div>
              {experience.map((exp, idx) => (
                <div key={exp.id || idx} className="gtp-work-item">
                  <div className="gtp-work-title-row">
                    <span className="gtp-work-role">{exp.role || exp.company}</span>
                    {exp.duration && <span className="gtp-work-date"> / {exp.duration}</span>}
                  </div>
                  {exp.company && <div className="gtp-work-company">{exp.company} {exp.location ? `— ${exp.location}` : ''}</div>}
                  {exp.details && exp.details.map((d, i) => (
                    <div key={i} className="gtp-bullet">• {d}</div>
                  ))}
                  {/* Tech Pills */}
                  <div className="gtp-pills-row">
                    {(exp.techStack ? exp.techStack.split(',') : ['Python', 'C++', 'AWS', 'Docker', 'GCP']).map((tech, ti) => (
                      <span key={ti} className="gtp-pill-tag">{tech.trim()}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* SKILLS */}
          {(skills1.length > 0 || skills2.length > 0) && (
            <div 
              className={getSectionClass('skills')}
              onClick={() => handleSectionClick('skills')}
            >
              <div className="gtp-sec-header">
                <span className="gtp-sec-icon">📊</span>
                <h2 className="gtp-sec-title">SKILLS</h2>
              </div>
              <div className="gtp-skills-list">
                {skills1.length > 0 && (
                  <div className="gtp-skill-group">
                    <strong>Languages:</strong> {skills1.join(', ')}
                  </div>
                )}
                {skills2.length > 0 && (
                  <div className="gtp-skill-group">
                    <strong>Tools & Frameworks:</strong> {skills2.join(', ')}
                  </div>
                )}
                {fieldOfInterest.length > 0 && (
                  <div className="gtp-skill-group">
                    <strong>Areas of Expertise:</strong> {fieldOfInterest.join(', ')}
                  </div>
                )}
                {languages.length > 0 && (
                  <div className="gtp-skill-group">
                    <strong>Spoken Languages:</strong> {languages.join(', ')}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right Column */}
        <div className="gtp-col">
          {/* OTHER PROJECTS */}
          {projects.length > 0 && (
            <div 
              className={getSectionClass('projects')}
              onClick={() => handleSectionClick('projects')}
            >
              <div className="gtp-sec-header">
                <span className="gtp-sec-icon">🚀</span>
                <h2 className="gtp-sec-title">OTHER PROJECTS</h2>
              </div>
              {projects.map((proj, idx) => (
                <div key={proj.id || idx} className="gtp-project-item">
                  <div className="gtp-proj-bullet">
                    • <strong>{proj.title}</strong> {proj.subtitle ? `- ${proj.subtitle}` : ''}
                    {proj.description && <span>: {proj.description}</span>}
                    {proj.techStack && <span className="gtp-proj-tech"> - <strong>{proj.techStack}</strong></span>}
                  </div>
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
              <div className="gtp-sec-header">
                <span className="gtp-sec-icon">🎓</span>
                <h2 className="gtp-sec-title">EDUCATION</h2>
              </div>
              {academics.map((edu, idx) => (
                <div key={edu.id || idx} className="gtp-edu-item">
                  <div className="gtp-edu-title-row">
                    <strong>{edu.degree || 'Degree'}</strong>
                    {edu.duration && <span className="gtp-edu-date"> - {edu.duration}</span>}
                  </div>
                  <div className="gtp-edu-inst">{edu.institution || 'University Name'}</div>
                  {edu.details && edu.details.map((d, i) => (
                    <div key={i} className="gtp-sub-detail">{d}</div>
                  ))}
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
              <div className="gtp-sec-header">
                <span className="gtp-sec-icon">📜</span>
                <h2 className="gtp-sec-title">CERTIFICATIONS</h2>
              </div>
              {certifications.map((c, idx) => (
                <div key={idx} className="gtp-bullet">
                  • <strong>{c.title}</strong> {c.issuer ? `— ${c.issuer}` : ''} {c.date ? `(${c.date})` : ''}
                </div>
              ))}
            </div>
          )}

          {/* AWARDS */}
          {achievements.length > 0 && (
            <div 
              className={getSectionClass('achievements')}
              onClick={() => handleSectionClick('achievements')}
            >
              <div className="gtp-sec-header">
                <span className="gtp-sec-icon">🏆</span>
                <h2 className="gtp-sec-title">AWARDS & ACHIEVEMENTS</h2>
              </div>
              {achievements.map((ach, idx) => (
                <div key={idx} className="gtp-bullet">
                  • {typeof ach === 'string' ? ach : (ach.title || JSON.stringify(ach))}
                </div>
              ))}
            </div>
          )}

          {/* ACTIVITIES / INTERESTS */}
          {(hobbies.length > 0 || extracurricular.length > 0) && (
            <div 
              className={getSectionClass('hobbies')}
              onClick={() => handleSectionClick('hobbies')}
            >
              <div className="gtp-sec-header">
                <span className="gtp-sec-icon">⚽</span>
                <h2 className="gtp-sec-title">ACTIVITIES / INTERESTS</h2>
              </div>
              {hobbies.length > 0 && (
                <div className="gtp-summary-text" style={{ marginBottom: '4px' }}>
                  Favorite activities: {hobbies.map(h => typeof h === 'string' ? h : (h.name || JSON.stringify(h))).join(', ')}
                </div>
              )}
              {extracurricular.map((item, idx) => (
                <div key={idx} className="gtp-bullet">
                  • {typeof item === 'string' ? item : (item.title || JSON.stringify(item))}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

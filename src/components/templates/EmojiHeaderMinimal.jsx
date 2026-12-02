import React from 'react';
import './Templates.css';

export default function EmojiHeaderMinimal({ data = {}, activeSection = '', onSelectSection, isThumbnail = false }) {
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

  const fullName = heading.fullName || `${heading.firstName || ''} ${heading.surname || ''}`.trim() || 'First Last';

  return (
    <div className={`template-sheet-base tmpl-emoji-minimal ${isThumbnail ? 'thumbnail-size' : 'full-size'}`}>
      {/* Centered Top Header with Emojis */}
      <div 
        className={getSectionClass('heading')}
        onClick={() => handleSectionClick('heading')}
      >
        <div className="ehm-header">
          <h1 className="ehm-name">{fullName}</h1>
          <div className="ehm-contact-row">
            {heading.location && <span>🏡 {heading.location}</span>}
            {heading.email && <span>📧 {heading.email}</span>}
            {heading.phone && <span>📞 {heading.phone}</span>}
            <span>🌐 website</span>
            <span>🐙 GitHub: git</span>
            <span>💼 LinkedIn: inkd</span>
          </div>
        </div>
      </div>

      {/* Summary */}
      {summary.trim() !== '' && (
        <div 
          className={getSectionClass('summary')}
          onClick={() => handleSectionClick('summary')}
        >
          <div className="ehm-section-title">📝 Summary</div>
          <hr className="ehm-rule" />
          <p className="ehm-body-text">{summary}</p>
        </div>
      )}

      {/* Education */}
      {academics.length > 0 && (
        <div 
          className={getSectionClass('academics')}
          onClick={() => handleSectionClick('academics')}
        >
          <div className="ehm-section-title">🎓 Education</div>
          <hr className="ehm-rule" />
          {academics.map((edu, idx) => (
            <div key={edu.id || idx} className="ehm-item">
              <div className="ehm-item-row">
                <strong className="ehm-bold-title">{edu.institution}</strong>
                <span className="ehm-right-meta">{edu.location || 'Berkeley, CA'}</span>
              </div>
              <div className="ehm-item-row">
                <span>{edu.degree} — <strong>GPA 3.98/4.00</strong></span>
                <span className="ehm-right-meta">{edu.duration || '2020–2023'}</span>
              </div>
              {fieldOfInterest.length > 0 && (
                <div className="ehm-sub-line">
                  <strong>Coursework:</strong> {fieldOfInterest.join(', ')}
                </div>
              )}
              {extracurricular.length > 0 && (
                <div className="ehm-sub-line">
                  <strong>Activities:</strong> {extracurricular.join(', ')}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div 
          className={getSectionClass('experience')}
          onClick={() => handleSectionClick('experience')}
        >
          <div className="ehm-section-title">💼 Experience</div>
          <hr className="ehm-rule" />
          {experience.map((exp, idx) => (
            <div key={exp.id || idx} className="ehm-item">
              <div className="ehm-item-row">
                <strong className="ehm-bold-title">{exp.company}</strong>
                <span className="ehm-right-meta">{heading.location || 'San Francisco, CA'}</span>
              </div>
              <div className="ehm-item-row">
                <span className="ehm-italic-role">{exp.role}</span>
                <span className="ehm-right-meta">{exp.duration || 'Sep 2021–Dec 2021'}</span>
              </div>
              {exp.details && exp.details.map((d, i) => (
                <div key={i} className="ehm-dash-bullet">– {d}</div>
              ))}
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
          <div className="ehm-section-title">🛠️ Projects</div>
          <hr className="ehm-rule" />
          {projects.map((proj, idx) => (
            <div key={proj.id || idx} className="ehm-item">
              <div className="ehm-item-row">
                <strong className="ehm-bold-title">{proj.title}</strong>
                <span className="ehm-right-meta">{proj.duration || '2023'}</span>
              </div>
              {proj.subtitle && <div className="ehm-italic-role">{proj.subtitle}</div>}
              {proj.description && <div className="ehm-dash-bullet">– {proj.description}</div>}
            </div>
          ))}
        </div>
      )}

      {/* Skills with Hand Emojis */}
      {(skills1.length > 0 || skills2.length > 0) && (
        <div 
          className={getSectionClass('skills')}
          onClick={() => handleSectionClick('skills')}
        >
          <div className="ehm-section-title">🖐️ Skills</div>
          <hr className="ehm-rule" />
          {skills1.length > 0 && (
            <div className="ehm-skill-line">
              👍 <strong>Expert:</strong> {skills1.join(', ')}
            </div>
          )}
          {skills2.length > 0 && (
            <div className="ehm-skill-line">
              👌 <strong>Proficient:</strong> {skills2.join(', ')}
            </div>
          )}
          {languages.length > 0 && (
            <div className="ehm-skill-line">
              🤏 <strong>Languages & Tools:</strong> {languages.join(', ')}
            </div>
          )}
        </div>
      )}

      {/* Awards & Certifications */}
      {(achievements.length > 0 || certifications.length > 0) && (
        <div 
          className={getSectionClass('achievements')}
          onClick={() => handleSectionClick('achievements')}
        >
          <div className="ehm-section-title">🏆 Awards & Certifications</div>
          <hr className="ehm-rule" />
          {achievements.map((ach, i) => (
            <div key={i} className="ehm-item-row">
              <span>{typeof ach === 'string' ? ach : (ach.title || JSON.stringify(ach))}</span>
              {typeof ach === 'object' && ach.year && <span className="ehm-right-meta">{ach.year}</span>}
            </div>
          ))}
          {certifications.map((c, i) => (
            <div key={i} className="ehm-item-row">
              <span>{c.title} {c.issuer ? `(${c.issuer})` : ''}</span>
              {c.date && <span className="ehm-right-meta">{c.date}</span>}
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
          <div className="ehm-section-title">🌟 Extracurricular Activities</div>
          <hr className="ehm-rule" />
          {extracurricular.map((act, i) => (
            <div key={i} className="ehm-dash-bullet">
              – {typeof act === 'string' ? act : (act.title || JSON.stringify(act))}
            </div>
          ))}
        </div>
      )}

      {/* Hobbies */}
      {hobbies.length > 0 && (
        <div 
          className={getSectionClass('hobbies')}
          onClick={() => handleSectionClick('hobbies')}
        >
          <div className="ehm-section-title">🎯 Hobbies & Interests</div>
          <hr className="ehm-rule" />
          <p className="ehm-body-text">
            {hobbies.map(h => typeof h === 'string' ? h : (h.name || JSON.stringify(h))).join(', ')}
          </p>
        </div>
      )}

      {/* Fields of Interest */}
      {fieldOfInterest.length > 0 && (
        <div 
          className={getSectionClass('fieldOfInterest')}
          onClick={() => handleSectionClick('fieldOfInterest')}
        >
          <div className="ehm-section-title">💡 Fields of Interest</div>
          <hr className="ehm-rule" />
          <p className="ehm-body-text">
            {fieldOfInterest.map(f => typeof f === 'string' ? f : (f.name || JSON.stringify(f))).join(', ')}
          </p>
        </div>
      )}
    </div>
  );
}

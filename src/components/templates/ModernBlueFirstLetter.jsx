import React from 'react';
import './Templates.css';

export default function ModernBlueFirstLetter({ data = {}, activeSection = '', onSelectSection, isThumbnail = false }) {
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

  const firstName = heading.firstName || 'Jason';
  const surname = heading.surname || 'Richards';
  const title = heading.title || 'Pursuing Future Career as Specialist';

  const renderSectionHeader = (titleText) => {
    const firstTwo = titleText.slice(0, 2);
    const rest = titleText.slice(2);
    return (
      <div className="mbfl-sec-header">
        <h2 className="mbfl-sec-title">
          <span className="mbfl-blue-first">{firstTwo}</span>{rest}
        </h2>
        <div className="mbfl-sec-line"></div>
      </div>
    );
  };

  return (
    <div className={`template-sheet-base tmpl-modern-blue-firstletter ${isThumbnail ? 'thumbnail-size' : 'full-size'}`}>
      {/* Header */}
      <div 
        className={getSectionClass('heading')}
        onClick={() => handleSectionClick('heading')}
      >
        <div className="mbfl-header">
          {heading.photoUrl && (
            <div className="mbfl-photo-box">
              <img src={heading.photoUrl} alt="Avatar" className="mbfl-photo-img" />
            </div>
          )}
          <div className="mbfl-header-center">
            <h1 className="mbfl-name-row">
              <span className="mbfl-name-light">{firstName}</span>{' '}
              <span className="mbfl-name-bold">{surname}</span>
            </h1>
            <div className="mbfl-contact-bar">
              {heading.phone && (
                <span>📞 {heading.phone}</span>
              )}
              {heading.email && (
                <span>✉️ {heading.email}</span>
              )}
              {heading.location && (
                <span>📍 {heading.location}</span>
              )}
              {heading.portfolio && (
                <span>🌐 {heading.portfolio}</span>
              )}
              {heading.github && (
                <span>🐙 {heading.github}</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Objectives / Summary */}
      {summary.trim() !== '' && (
        <div 
          className={getSectionClass('summary')}
          onClick={() => handleSectionClick('summary')}
        >
          {renderSectionHeader('Objectives')}
          <div className="mbfl-subheading-caps">{title.toUpperCase()}</div>
          <p className="mbfl-body-text">• {summary}</p>
        </div>
      )}

      {/* Education */}
      {academics.length > 0 && (
        <div 
          className={getSectionClass('academics')}
          onClick={() => handleSectionClick('academics')}
        >
          {renderSectionHeader('Education')}
          {academics.map((edu, idx) => (
            <div key={edu.id || idx} className="mbfl-item-entry">
              <div className="mbfl-item-top">
                <strong className="mbfl-item-title">{edu.degree || 'B.S. Degree'}</strong>
                <span className="mbfl-item-right-blue">
                  {edu.location || 'City, State'} &nbsp;&nbsp;|&nbsp;&nbsp; {edu.duration || '2018'}
                </span>
              </div>
              <div className="mbfl-subheading-caps">{edu.institution || 'UNIVERSITY NAME'}</div>
              {edu.details && edu.details.map((d, i) => (
                <div key={i} className="mbfl-bullet-line">• {d}</div>
              ))}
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
          {renderSectionHeader('Experience')}
          {experience.map((exp, idx) => (
            <div key={exp.id || idx} className="mbfl-item-entry">
              <div className="mbfl-item-top">
                <strong className="mbfl-item-title">{exp.role || exp.company}</strong>
                <span className="mbfl-item-right-blue">
                  {exp.location || 'Location'} &nbsp;&nbsp;|&nbsp;&nbsp; {exp.duration || 'Date'}
                </span>
              </div>
              <div className="mbfl-subheading-caps">{exp.company ? exp.company.toUpperCase() : 'ORGANIZATION'}</div>
              {exp.details && exp.details.map((d, i) => (
                <div key={i} className="mbfl-bullet-line">• {d}</div>
              ))}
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
          {renderSectionHeader('Certifications')}
          {certifications.map((c, i) => (
            <div key={i} className="mbfl-bullet-line">
              • <strong>{c.title}</strong> {c.issuer ? `— ${c.issuer}` : ''} {c.date ? `(${c.date})` : ''}
            </div>
          ))}
        </div>
      )}

      {/* Service and Leadership / Extracurricular */}
      {(extracurricular.length > 0 || achievements.length > 0) && (
        <div 
          className={getSectionClass('extracurricular')}
          onClick={() => handleSectionClick('extracurricular')}
        >
          {renderSectionHeader('Service and Leadership')}
          {extracurricular.map((item, idx) => (
            <div key={idx} className="mbfl-bullet-line">
              • {typeof item === 'string' ? item : (item.title || JSON.stringify(item))}
            </div>
          ))}
          {achievements.map((ach, idx) => (
            <div key={idx} className="mbfl-bullet-line">
              • <strong>Award:</strong> {typeof ach === 'string' ? ach : (ach.title || JSON.stringify(ach))}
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
          {renderSectionHeader('Projects')}
          {projects.map((proj, idx) => (
            <div key={proj.id || idx} className="mbfl-item-entry">
              <div className="mbfl-item-top">
                <strong className="mbfl-item-title">{proj.title}</strong>
                {proj.duration && <span className="mbfl-item-right-blue">{proj.duration}</span>}
              </div>
              {proj.description && <div className="mbfl-bullet-line">• {proj.description}</div>}
              {proj.techStack && <div className="mbfl-bullet-line">• Technologies: {proj.techStack}</div>}
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {(skills1.length > 0 || skills2.length > 0 || languages.length > 0) && (
        <div 
          className={getSectionClass('skills')}
          onClick={() => handleSectionClick('skills')}
        >
          {renderSectionHeader('Skills & Competencies')}
          {skills1.length > 0 && <div className="mbfl-bullet-line">• <strong>Core:</strong> {skills1.join(', ')}</div>}
          {skills2.length > 0 && <div className="mbfl-bullet-line">• <strong>Tools & Frameworks:</strong> {skills2.join(', ')}</div>}
          {languages.length > 0 && <div className="mbfl-bullet-line">• <strong>Languages:</strong> {languages.map(l => typeof l === 'string' ? l : (l.language || l.name || JSON.stringify(l))).join(', ')}</div>}
        </div>
      )}

      {/* Hobbies & Fields of Interest */}
      {(hobbies.length > 0 || fieldOfInterest.length > 0) && (
        <div 
          className={getSectionClass('hobbies')}
          onClick={() => handleSectionClick('hobbies')}
        >
          {renderSectionHeader('Hobbies & Interests')}
          {hobbies.length > 0 && (
            <div className="mbfl-bullet-line">
              • <strong>Hobbies:</strong> {hobbies.map(h => typeof h === 'string' ? h : (h.name || JSON.stringify(h))).join(', ')}
            </div>
          )}
          {fieldOfInterest.length > 0 && (
            <div className="mbfl-bullet-line">
              • <strong>Fields of Interest:</strong> {fieldOfInterest.map(f => typeof f === 'string' ? f : (f.name || JSON.stringify(f))).join(', ')}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

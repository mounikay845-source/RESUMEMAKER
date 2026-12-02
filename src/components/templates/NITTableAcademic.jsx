import React from 'react';
import './Templates.css';

export default function NITTableAcademic({ data = {}, activeSection = '', onSelectSection, isThumbnail = false }) {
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

  const fullName = heading.fullName || `${heading.firstName || ''} ${heading.surname || ''}`.trim() || 'First Name Last Name';

  return (
    <div className={`template-sheet-base tmpl-nit-table-academic ${isThumbnail ? 'thumbnail-size' : 'full-size'}`}>
      {/* Header */}
      <div 
        className={getSectionClass('heading')}
        onClick={() => handleSectionClick('heading')}
      >
        <div className="nit-header-flex">
          <div className="nit-header-left">
            <div className="nit-emblem-placeholder">
              <span>NIT</span>
            </div>
            <div>
              <h1 className="nit-name">{fullName}</h1>
              <div className="nit-sub-info">Your Roll No: 2022CSE104</div>
              <div className="nit-sub-info">Bachelor of Technology in Computer Science & Engineering</div>
              <div className="nit-sub-info">Dr. B. R. Ambedkar National Institute of Technology, Jalandhar</div>
            </div>
          </div>
          <div className="nit-header-right">
            <div>📞 +{heading.phone || '91-Your Phone Number'}</div>
            <div>✉️ {heading.email || 'your email'}</div>
            <div>🌐 Portfolio</div>
            <div>🐙 GitHub</div>
            <div>💼 LinkedIn</div>
          </div>
        </div>
      </div>

      {/* SUMMARY */}
      {summary.trim() !== '' && (
        <div 
          className={getSectionClass('summary')}
          onClick={() => handleSectionClick('summary')}
        >
          <div className="nit-section-title">SUMMARY</div>
          <hr className="nit-section-rule" />
          <p className="nit-body-text">{summary}</p>
        </div>
      )}

      {/* EDUCATION TABLE */}
      {academics.length > 0 && (
        <div 
          className={getSectionClass('academics')}
          onClick={() => handleSectionClick('academics')}
        >
          <div className="nit-section-title">EDUCATION</div>
          <hr className="nit-section-rule" />
          <table className="nit-edu-table">
            <thead>
              <tr>
                <th>Degree</th>
                <th>Institute</th>
                <th>Board / University</th>
                <th>CGPA / Percentage</th>
                <th>Year</th>
              </tr>
            </thead>
            <tbody>
              {academics.map((edu, i) => (
                <tr key={edu.id || i}>
                  <td><strong>{edu.degree || 'B.Tech CSE'}</strong></td>
                  <td>{edu.institution || 'NIT Jalandhar'}</td>
                  <td>NIT Jalandhar / CBSE</td>
                  <td>{i === 0 ? '8.61 (Till 5th Sem)' : i === 1 ? '91.38%' : '85.57%'}</td>
                  <td>{edu.duration || '2019-2023'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* EXPERIENCE */}
      {experience.length > 0 && (
        <div 
          className={getSectionClass('experience')}
          onClick={() => handleSectionClick('experience')}
        >
          <div className="nit-section-title">EXPERIENCE</div>
          <hr className="nit-section-rule" />
          {experience.map((exp, idx) => (
            <div key={exp.id || idx} className="nit-item-block">
              <div className="nit-item-header">
                <strong>• {exp.company}</strong>
                <span className="nit-item-meta">{exp.duration || 'June 2021 - July 2021'}</span>
              </div>
              <div className="nit-item-header">
                <em className="nit-italic-title">{exp.role}</em>
                <span className="nit-item-meta">{heading.location || 'Location'}</span>
              </div>
              {exp.details && exp.details.map((d, i) => (
                <div key={i} className="nit-bullet">– {d}</div>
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
          <div className="nit-section-title">PROJECTS</div>
          <hr className="nit-section-rule" />
          {projects.map((proj, idx) => (
            <div key={proj.id || idx} className="nit-item-block">
              <div className="nit-item-header">
                <strong>• {proj.title}</strong>
                <span className="nit-item-meta">{proj.duration || 'Mar 2021 - Apr 2021'}</span>
              </div>
              {proj.subtitle && (
                <div className="nit-item-header">
                  <em className="nit-italic-title">{proj.subtitle}</em>
                  <strong>Github</strong>
                </div>
              )}
              {proj.description && <div className="nit-bullet">– {proj.description}</div>}
            </div>
          ))}
        </div>
      )}

      {/* TECHNICAL SKILLS */}
      {(skills1.length > 0 || skills2.length > 0) && (
        <div 
          className={getSectionClass('skills')}
          onClick={() => handleSectionClick('skills')}
        >
          <div className="nit-section-title">TECHNICAL SKILLS</div>
          <hr className="nit-section-rule" />
          {skills1.length > 0 && (
            <div className="nit-skill-line">• <strong>Programming Languages:</strong> {skills1.join(', ')}</div>
          )}
          {skills2.length > 0 && (
            <div className="nit-skill-line">• <strong>Tools and Frameworks:</strong> {skills2.join(', ')}</div>
          )}
          <div className="nit-skill-line">• <strong>Operating Systems:</strong> Windows, Linux & Android</div>
        </div>
      )}

      {/* KEY COURSES TAKEN */}
      {fieldOfInterest.length > 0 && (
        <div 
          className={getSectionClass('fieldOfInterest')}
          onClick={() => handleSectionClick('fieldOfInterest')}
        >
          <div className="nit-section-title">KEY COURSES TAKEN</div>
          <hr className="nit-section-rule" />
          <div className="nit-skill-line">• <strong>CSE & Maths:</strong> {fieldOfInterest.join(', ')}, Data Structures and Algorithms, Operating System, Database Management System</div>
          <div className="nit-skill-line">• <strong>Electronics & Engineering:</strong> Digital Electronics, Analog Integrated Circuits, Computer Organization</div>
        </div>
      )}

      {/* CERTIFICATIONS & POSITIONS OF RESPONSIBILITY */}
      {(certifications.length > 0 || extracurricular.length > 0) && (
        <div 
          className={getSectionClass('certifications')}
          onClick={() => handleSectionClick('certifications')}
        >
          <div className="nit-section-title">POSITIONS OF RESPONSIBILITY & CERTIFICATIONS</div>
          <hr className="nit-section-rule" />
          {extracurricular.map((act, i) => (
            <div key={i} className="nit-item-header">
              <span>• {act}</span>
              <span className="nit-item-meta">Apr. 2024 - Present</span>
            </div>
          ))}
          {certifications.map((c, i) => (
            <div key={i} className="nit-skill-line">• <strong>{c.title}:</strong> Certified by {c.issuer}</div>
          ))}
        </div>
      )}

      {/* LANGUAGES & HOBBIES */}
      {(languages.length > 0 || hobbies.length > 0) && (
        <div 
          className={getSectionClass('languages')}
          onClick={() => handleSectionClick('languages')}
        >
          <div className="nit-section-title">LANGUAGES & HOBBIES</div>
          <hr className="nit-section-rule" />
          {languages.length > 0 && (
            <div className="nit-skill-line">
              • <strong>Languages Spoken:</strong> {languages.map(l => typeof l === 'string' ? l : (l.language || l.name || JSON.stringify(l))).join(', ')}
            </div>
          )}
          {hobbies.length > 0 && (
            <div className="nit-skill-line">
              • <strong>Hobbies & Interests:</strong> {hobbies.map(h => typeof h === 'string' ? h : (h.name || JSON.stringify(h))).join(', ')}
            </div>
          )}
        </div>
      )}

      {/* ACHIEVEMENTS */}
      {achievements.length > 0 && (
        <div 
          className={getSectionClass('achievements')}
          onClick={() => handleSectionClick('achievements')}
        >
          <div className="nit-section-title">ACHIEVEMENTS</div>
          <hr className="nit-section-rule" />
          {achievements.map((ach, i) => (
            <div key={i} className="nit-item-header">
              <span>• {typeof ach === 'string' ? ach : (ach.title || JSON.stringify(ach))}</span>
              {typeof ach === 'object' && ach.year && <span className="nit-item-meta">{ach.year}</span>}
            </div>
          ))}
        </div>
      )}

      {/* Footer Timestamp */}
      <div className="nit-footer-timestamp">Last updated: October 04, 2026</div>
    </div>
  );
}

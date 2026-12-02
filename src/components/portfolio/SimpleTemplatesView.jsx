import React from 'react';
import { Award, Briefcase, ExternalLink, GitBranch, Link2, Mail, MapPin, Phone, Terminal } from 'lucide-react';

function Avatar({ personal, initial, className = 'pfv-t30-avatar-sm', style }) {
  return personal.profilePhoto ? (
    <img src={personal.profilePhoto} alt={personal.fullName || 'Profile'} className={className} style={style} />
  ) : (
    <div className={className} style={{ background: 'var(--t30-primary)', color: '#ffffff', ...style }}>
      {initial}
    </div>
  );
}

function ContactRow({ personal }) {
  return (
    <div className="pfv-t30-links-row" style={{ color: 'var(--t30-muted)', fontWeight: 500 }}>
      {personal.email && <span><Mail size={12} /> {personal.email}</span>}
      {personal.phone && <span><Phone size={12} /> {personal.phone}</span>}
      {personal.location && <span><MapPin size={12} /> {personal.location}</span>}
      {personal.githubUrl && (
        <a href={personal.githubUrl} target="_blank" rel="noreferrer"><GitBranch size={12} /> GitHub</a>
      )}
      {personal.linkedinUrl && (
        <a href={personal.linkedinUrl} target="_blank" rel="noreferrer"><Link2 size={12} /> LinkedIn</a>
      )}
    </div>
  );
}

export default function SimpleTemplatesView({ ctx }) {
  const { template, vis, personal, fullName, title, about, initial, skillGroups, flatSkills, projects, education, experience, certifications, isThumbnail } = ctx;

  /* 1. SIMPLE WHITE — Hairline top bar, centered classic hero, clean single-column rules */
  if (template.id === 'simple-white') {
    return (
      <div className="pfv-t30-inner" style={{ maxWidth: '800px' }}>
        <nav className="pfv-t30-nav">
          <strong style={{ fontSize: '0.94rem' }}>{fullName}</strong>
          <div className="pfv-t30-nav-links">
            <span>About</span><span>Projects</span><span>Skills</span><span>Contact</span>
          </div>
        </nav>

        {vis.home && (
          <header className="pfv-t30-hero">
            <Avatar personal={personal} initial={initial} className="pfv-t30-avatar-lg" />
            <h1>{fullName}</h1>
            <div style={{ color: 'var(--t30-secondary)', fontWeight: 600 }}>{title}</div>
            {personal.location && <div style={{ fontSize: '0.78rem', color: 'var(--t30-muted)' }}>{personal.location}</div>}
          </header>
        )}

        {vis.about && (
          <section className="pfv-t30-ruled-sec">
            <h3 style={{ margin: '0 0 6px', fontSize: '0.96rem' }}>About</h3>
            <p style={{ margin: 0, color: 'var(--t30-muted)', fontSize: '0.88rem' }}>{about}</p>
          </section>
        )}

        {vis.skills && flatSkills.length > 0 && (
          <section className="pfv-t30-ruled-sec">
            <h3 style={{ margin: '0 0 8px', fontSize: '0.96rem' }}>Core Skills</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {flatSkills.map((s, i) => <span key={i} className="pfv-t30-chip">{s}</span>)}
            </div>
          </section>
        )}

        {vis.projects && projects.length > 0 && (
          <section className="pfv-t30-ruled-sec">
            <h3 style={{ margin: '0 0 10px', fontSize: '0.96rem' }}>Selected Projects</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {projects.map((pr, idx) => (
                <div key={pr.id || idx} style={{ border: '1px solid var(--t30-border)', padding: '14px', borderRadius: '8px' }}>
                  <strong>{pr.name}</strong>
                  {pr.technologies && <div style={{ fontSize: '0.76rem', color: 'var(--t30-secondary)' }}>{pr.technologies}</div>}
                  <p style={{ margin: '6px 0 0', fontSize: '0.84rem', color: 'var(--t30-muted)' }}>{pr.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {(vis.experience || vis.education) && (
          <section className="pfv-t30-ruled-sec" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
            {vis.experience && (
              <div>
                <h3 style={{ margin: '0 0 8px', fontSize: '0.94rem' }}>Experience</h3>
                {experience.map((ex, i) => (
                  <div key={i} style={{ marginBottom: '8px', fontSize: '0.84rem' }}>
                    <strong>{ex.jobTitle}</strong> — {ex.companyName}
                    <div style={{ fontSize: '0.76rem', color: 'var(--t30-muted)' }}>{ex.duration}</div>
                  </div>
                ))}
              </div>
            )}
            {vis.education && (
              <div>
                <h3 style={{ margin: '0 0 8px', fontSize: '0.94rem' }}>Education</h3>
                {education.map((ed, i) => (
                  <div key={i} style={{ marginBottom: '8px', fontSize: '0.84rem' }}>
                    <strong>{ed.degreeBranch}</strong>
                    <div style={{ fontSize: '0.76rem', color: 'var(--t30-muted)' }}>{ed.collegeName} {ed.graduationYear}</div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {vis.certifications && certifications.length > 0 && (
          <section className="pfv-t30-ruled-sec">
            <h3 style={{ margin: '0 0 6px', fontSize: '0.94rem' }}>Certifications</h3>
            {certifications.map((c, i) => <div key={i} style={{ fontSize: '0.82rem', color: 'var(--t30-muted)' }}>• {c.title} ({c.issuer})</div>)}
          </section>
        )}

        {vis.contact && (
          <footer style={{ paddingTop: '16px' }}>
            <ContactRow personal={personal} />
          </footer>
        )}
      </div>
    );
  }

  /* 2. MINIMAL CLASSIC — Centered serif header, left prose hero, numbered editorial list */
  if (template.id === 'minimal-classic') {
    return (
      <div className="pfv-t30-inner">
        <nav className="pfv-t30-nav-serif">
          <div style={{ fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--t30-secondary)' }}>Portfolio Monograph</div>
          <div className="pfv-t30-nav-links" style={{ justifyContent: 'center', marginTop: '8px' }}>
            <span>Profile</span><span>Work</span><span>Expertise</span><span>Credentials</span>
          </div>
        </nav>

        {vis.home && (
          <header className="pfv-t30-hero-prose">
            <div>
              <h1>{fullName}</h1>
              <div style={{ fontStyle: 'italic', color: 'var(--t30-secondary)', marginBottom: '8px' }}>{title}</div>
              {vis.about && <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--t30-muted)' }}>{about}</p>}
            </div>
            <Avatar personal={personal} initial={initial} className="pfv-t30-avatar-rect" />
          </header>
        )}

        {vis.projects && projects.length > 0 && (
          <section style={{ padding: '16px 0' }}>
            <div style={{ fontSize: '0.78rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--t30-secondary)', marginBottom: '8px' }}>Selected Works</div>
            {projects.map((pr, idx) => (
              <div key={pr.id || idx} className="pfv-t30-num-row">
                <div className="pfv-t30-roman">0{idx + 1}.</div>
                <div>
                  <strong style={{ fontSize: '0.96rem' }}>{pr.name}</strong>
                  {pr.technologies && <div style={{ fontSize: '0.76rem', color: 'var(--t30-secondary)', fontStyle: 'italic' }}>{pr.technologies}</div>}
                  <p style={{ margin: '4px 0 0', fontSize: '0.84rem', color: 'var(--t30-muted)' }}>{pr.description}</p>
                </div>
              </div>
            ))}
          </section>
        )}

        {vis.skills && skillGroups.length > 0 && (
          <section style={{ padding: '14px 0', borderBottom: '1px solid var(--t30-border)' }}>
            <div style={{ fontSize: '0.78rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--t30-secondary)', marginBottom: '8px' }}>Competencies</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px' }}>
              {skillGroups.map((g) => (
                <div key={g.key} style={{ fontSize: '0.82rem' }}>
                  <strong>{g.label}:</strong> <span style={{ color: 'var(--t30-muted)' }}>{g.items.join(', ')}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {vis.contact && <footer style={{ paddingTop: '14px' }}><ContactRow personal={personal} /></footer>}
      </div>
    );
  }

  /* 3. CLEAN PROFESSIONAL — Blue corporate header bar, 2-col summary card, competency boxes */
  if (template.id === 'clean-professional') {
    return (
      <div>
        <nav className="pfv-t30-corp-bar">
          <strong style={{ fontSize: '0.94rem' }}>{fullName} • {title}</strong>
          <div className="pfv-t30-nav-links" style={{ color: '#ffffff' }}>
            <span>Overview</span><span>Skills</span><span>Case Studies</span><span>Contact</span>
          </div>
        </nav>

        <div className="pfv-t30-inner">
          {vis.home && (
            <header className="pfv-t30-corp-hero">
              <div>
                <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--t30-primary)' }}>Executive Profile</span>
                <h1 style={{ margin: '4px 0', fontSize: '1.75rem', fontWeight: 800 }}>{fullName}</h1>
                <div style={{ fontWeight: 600, marginBottom: '8px' }}>{title}</div>
                {vis.about && <p style={{ margin: '0 0 10px', fontSize: '0.84rem', color: 'var(--t30-muted)' }}>{about}</p>}
                <ContactRow personal={personal} />
              </div>
              <Avatar personal={personal} initial={initial} className="pfv-t30-avatar-rect" />
            </header>
          )}

          {vis.skills && skillGroups.length > 0 && (
            <section className="pfv-t30-corp-grid2">
              {skillGroups.slice(0, isThumbnail ? 2 : 4).map((g) => (
                <div key={g.key} style={{ background: 'var(--t30-card-bg)', border: '1px solid var(--t30-border)', padding: '12px 14px', borderRadius: '8px' }}>
                  <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--t30-primary)', marginBottom: '6px', textTransform: 'uppercase' }}>{g.label}</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--t30-muted)' }}>{g.items.join(' • ')}</div>
                </div>
              ))}
            </section>
          )}

          {vis.projects && projects.length > 0 && (
            <section style={{ marginTop: '16px' }}>
              <h3 style={{ margin: '0 0 10px', borderBottom: '2px solid var(--t30-primary)', paddingBottom: '4px', display: 'inline-block' }}>Project Case Studies</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {projects.map((pr, idx) => (
                  <div key={idx} style={{ background: 'var(--t30-card-bg)', border: '1px solid var(--t30-border)', borderLeft: '4px solid var(--t30-primary)', padding: '14px', borderRadius: '8px' }}>
                    <strong>{pr.name}</strong> — <span style={{ fontSize: '0.78rem', color: 'var(--t30-primary)' }}>{pr.technologies}</span>
                    <p style={{ margin: '6px 0 0', fontSize: '0.84rem', color: 'var(--t30-muted)' }}>{pr.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {(vis.experience || vis.education || vis.certifications) && (
            <section className="pfv-t30-corp-grid2">
              {vis.experience && experience.map((ex, i) => (
                <div key={i} style={{ background: 'var(--t30-card-bg)', border: '1px solid var(--t30-border)', padding: '12px', borderRadius: '8px', fontSize: '0.82rem' }}>
                  <strong>{ex.jobTitle}</strong>
                  <div style={{ color: 'var(--t30-primary)', fontSize: '0.76rem' }}>{ex.companyName} ({ex.duration})</div>
                  <p style={{ margin: '4px 0 0', color: 'var(--t30-muted)' }}>{ex.responsibilities}</p>
                </div>
              ))}
              {vis.education && education.map((ed, i) => (
                <div key={`ed-${i}`} style={{ background: 'var(--t30-card-bg)', border: '1px solid var(--t30-border)', padding: '12px', borderRadius: '8px', fontSize: '0.82rem' }}>
                  <strong>{ed.degreeBranch}</strong>
                  <div style={{ color: 'var(--t30-primary)', fontSize: '0.76rem' }}>{ed.collegeName} • {ed.graduationYear}</div>
                </div>
              ))}
            </section>
          )}
        </div>
      </div>
    );
  }

  /* 4. BASIC DEVELOPER — Repo tabs + CLI intro + JSON code stack + repo cards */
  if (template.id === 'basic-developer') {
    return (
      <div>
        <nav className="pfv-t30-repo-nav">
          <span style={{ fontWeight: 700, color: 'var(--t30-primary)' }}>
            <Terminal size={13} style={{ verticalAlign: 'middle' }} /> ~/{fullName.toLowerCase().replace(/\s+/g, '-')}
          </span>
          <div className="pfv-t30-nav-links">
            <span>README.md</span><span>repos/</span><span>stack.json</span>
          </div>
        </nav>

        <div className="pfv-t30-inner" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {vis.home && (
            <header className="pfv-t30-cli-hero">
              <Avatar personal={personal} initial={initial} className="pfv-t30-avatar-sm" style={{ borderRadius: '8px' }} />
              <div>
                <div style={{ fontSize: '0.72rem', color: 'var(--t30-primary)' }}>// DEVELOPER PROFILE</div>
                <h1 style={{ margin: '2px 0', fontSize: '1.45rem' }}>{fullName}</h1>
                <div style={{ fontSize: '0.8rem', color: 'var(--t30-muted)' }}>$ role --title=&quot;{title}&quot;</div>
              </div>
            </header>
          )}

          {vis.skills && skillGroups.length > 0 && (
            <pre className="pfv-t30-code-box">
              {`const stack = {\n${skillGroups.slice(0, 4).map((g) => `  "${g.label}": [${g.items.slice(0, 4).map((i) => `"${i}"`).join(', ')}]`).join(',\n')}\n};`}
            </pre>
          )}

          {vis.projects && projects.length > 0 && (
            <section className="pfv-t30-repo-grid">
              {projects.map((pr, idx) => (
                <div key={idx} className="pfv-t30-repo-card">
                  <div style={{ fontWeight: 700, color: 'var(--t30-primary)', fontSize: '0.88rem' }}>📦 {pr.name}</div>
                  <p style={{ margin: '6px 0', fontSize: '0.78rem', color: 'var(--t30-muted)' }}>{pr.description}</p>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700 }}>● {pr.technologies}</div>
                </div>
              ))}
            </section>
          )}

          {vis.contact && <ContactRow personal={personal} />}
        </div>
      </div>
    );
  }

  /* 5. ELEGANT PROFILE — Warm arch portrait spotlight + centered bio + paired highlight frames */
  if (template.id === 'elegant-profile') {
    return (
      <div className="pfv-t30-inner" style={{ maxWidth: '820px' }}>
        <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', fontSize: '0.8rem' }}>
          <span style={{ color: 'var(--t30-primary)', fontWeight: 800 }}>◆ {initial}.</span>
          <div className="pfv-t30-nav-links">
            <span>Story</span><span>Showcase</span><span>Background</span><span>Connect</span>
          </div>
        </nav>

        {vis.home && (
          <header className="pfv-t30-spotlight-hero">
            <Avatar personal={personal} initial={initial} className="pfv-t30-arch-photo" />
            <h1 style={{ margin: '6px 0 0', fontSize: '1.85rem' }}>{fullName}</h1>
            <div style={{ color: 'var(--t30-secondary)', fontWeight: 600 }}>{title}</div>
            <div className="pfv-t30-rule-accent" />
            {vis.about && <p style={{ maxWidth: '580px', margin: 0, fontSize: '0.86rem', color: 'var(--t30-muted)' }}>{about}</p>}
          </header>
        )}

        {vis.projects && projects.length > 0 && (
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px', marginTop: '16px' }}>
            {projects.map((pr, idx) => (
              <div key={idx} style={{ background: 'var(--t30-card-bg)', border: '1px solid var(--t30-border)', borderRadius: '14px', padding: '16px', textAlign: 'center' }}>
                <strong style={{ color: 'var(--t30-primary)' }}>{pr.name}</strong>
                <p style={{ margin: '6px 0', fontSize: '0.82rem', color: 'var(--t30-muted)' }}>{pr.description}</p>
                <div style={{ fontSize: '0.74rem', fontWeight: 700 }}>{pr.technologies}</div>
              </div>
            ))}
          </section>
        )}

        {vis.skills && flatSkills.length > 0 && (
          <section style={{ textAlign: 'center', marginTop: '16px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px' }}>
              {flatSkills.map((s, i) => <span key={i} className="pfv-t30-chip">{s}</span>)}
            </div>
          </section>
        )}

        {vis.contact && <footer style={{ marginTop: '18px', display: 'flex', justifyContent: 'center' }}><ContactRow personal={personal} /></footer>}
      </div>
    );
  }

  /* 6. SIMPLE SIDEBAR — Fixed left rail holding avatar/nav + right structured pane */
  if (template.id === 'simple-sidebar') {
    return (
      <div className="pfv-t30-sidebar-layout">
        <aside className="pfv-t30-rail">
          <div>
            <Avatar personal={personal} initial={initial} className="pfv-t30-avatar-lg" style={{ borderColor: '#ffffff' }} />
            <h1 style={{ margin: '12px 0 4px', fontSize: '1.3rem', color: '#ffffff' }}>{fullName}</h1>
            <div style={{ fontSize: '0.82rem', opacity: 0.9 }}>{title}</div>
            <div className="pfv-t30-rail-links" style={{ marginTop: '16px' }}>
              <span>01. About Me</span>
              <span>02. Projects ({projects.length})</span>
              <span>03. Skills ({flatSkills.length})</span>
              <span>04. Experience</span>
            </div>
          </div>
          <div style={{ fontSize: '0.75rem', opacity: 0.85 }}>
            {personal.location && <div><MapPin size={11} /> {personal.location}</div>}
            {personal.email && <div><Mail size={11} /> {personal.email}</div>}
          </div>
        </aside>

        <div style={{ padding: '22px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {vis.about && (
            <section style={{ background: 'var(--t30-card-bg)', border: '1px solid var(--t30-border)', borderRadius: '10px', padding: '16px' }}>
              <h3 style={{ margin: '0 0 6px', color: 'var(--t30-primary)' }}>Profile Summary</h3>
              <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--t30-muted)' }}>{about}</p>
            </section>
          )}
          {vis.skills && skillGroups.length > 0 && (
            <section style={{ background: 'var(--t30-card-bg)', border: '1px solid var(--t30-border)', borderRadius: '10px', padding: '16px' }}>
              <h3 style={{ margin: '0 0 8px', color: 'var(--t30-primary)' }}>Technical Matrix</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {flatSkills.map((s, i) => <span key={i} className="pfv-t30-chip">{s}</span>)}
              </div>
            </section>
          )}
          {vis.projects && projects.length > 0 && (
            <section style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {projects.map((pr, idx) => (
                <div key={idx} style={{ background: 'var(--t30-card-bg)', border: '1px solid var(--t30-border)', borderRadius: '10px', padding: '14px' }}>
                  <strong>{pr.name}</strong>
                  <div style={{ fontSize: '0.75rem', color: 'var(--t30-primary)' }}>{pr.technologies}</div>
                  <p style={{ margin: '4px 0 0', fontSize: '0.82rem', color: 'var(--t30-muted)' }}>{pr.description}</p>
                </div>
              ))}
            </section>
          )}
        </div>
      </div>
    );
  }

  /* 7. CLASSIC RESUME — Printable paper CV sheet with letterhead & year-column ledger */
  if (template.id === 'classic-resume') {
    return (
      <div style={{ padding: '10px 14px' }}>
        <div className="pfv-t30-cv-sheet">
          {vis.home && (
            <header className="pfv-t30-cv-head">
              <div>
                <h1 style={{ margin: 0, fontSize: '1.85rem' }}>{fullName}</h1>
                <div style={{ fontWeight: 700, color: 'var(--t30-secondary)', marginBottom: '6px' }}>{title}</div>
                <ContactRow personal={personal} />
              </div>
              {personal.profilePhoto && <Avatar personal={personal} initial={initial} className="pfv-t30-avatar-sm" style={{ borderRadius: '4px' }} />}
            </header>
          )}

          {vis.about && (
            <div>
              <div className="pfv-t30-cv-sec-title">Summary</div>
              <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--t30-muted)' }}>{about}</p>
            </div>
          )}

          {vis.experience && experience.length > 0 && (
            <div>
              <div className="pfv-t30-cv-sec-title">Experience</div>
              {experience.map((ex, i) => (
                <div key={i} className="pfv-t30-cv-row">
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--t30-secondary)' }}>{ex.duration || 'Current'}</div>
                  <div style={{ fontSize: '0.84rem' }}>
                    <strong>{ex.jobTitle}</strong> — {ex.companyName}
                    <div style={{ color: 'var(--t30-muted)' }}>{ex.responsibilities}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {vis.education && education.length > 0 && (
            <div>
              <div className="pfv-t30-cv-sec-title">Education</div>
              {education.map((ed, i) => (
                <div key={i} className="pfv-t30-cv-row">
                  <div style={{ fontSize: '0.78rem', fontWeight: 700 }}>{ed.graduationYear || 'Graduated'}</div>
                  <div style={{ fontSize: '0.84rem' }}>
                    <strong>{ed.degreeBranch}</strong> • {ed.collegeName} {ed.cgpa ? `(CGPA ${ed.cgpa})` : ''}
                  </div>
                </div>
              ))}
            </div>
          )}

          {vis.projects && projects.length > 0 && (
            <div>
              <div className="pfv-t30-cv-sec-title">Key Projects</div>
              {projects.map((pr, i) => (
                <div key={i} style={{ marginBottom: '6px', fontSize: '0.82rem' }}>
                  <strong>• {pr.name}</strong> ({pr.technologies}): <span style={{ color: 'var(--t30-muted)' }}>{pr.description}</span>
                </div>
              ))}
            </div>
          )}

          {vis.skills && flatSkills.length > 0 && (
            <div>
              <div className="pfv-t30-cv-sec-title">Technical Skills</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--t30-muted)' }}>{flatSkills.join(' · ')}</div>
            </div>
          )}
        </div>
      </div>
    );
  }

  /* 8. MINIMAL GRID — Clean modular grid tiles across header, skills & projects */
  if (template.id === 'minimal-grid') {
    return (
      <div className="pfv-t30-inner">
        <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem' }}>
          <strong style={{ color: 'var(--t30-primary)' }}>GRID // {initial}</strong>
          <div className="pfv-t30-nav-links"><span>Work</span><span>Stack</span><span>Bio</span></div>
        </nav>

        {vis.home && (
          <div className="pfv-t30-bento-top">
            <div className="pfv-t30-bento-tile">
              <h1 style={{ margin: '0 0 6px', fontSize: '1.7rem' }}>{fullName}</h1>
              <div style={{ color: 'var(--t30-primary)', fontWeight: 700, marginBottom: '8px' }}>{title}</div>
              {vis.about && <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--t30-muted)' }}>{about}</p>}
            </div>
            <div className="pfv-t30-bento-tile" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: '8px' }}>
              <Avatar personal={personal} initial={initial} className="pfv-t30-avatar-sm" style={{ borderRadius: '10px' }} />
              <div style={{ fontSize: '0.76rem', color: 'var(--t30-muted)' }}>{personal.location || 'Remote'}</div>
            </div>
          </div>
        )}

        {vis.projects && projects.length > 0 && (
          <div className="pfv-t30-grid-2">
            {projects.map((pr, idx) => (
              <div key={idx} className="pfv-t30-bento-tile">
                <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--t30-primary)' }}>P-0{idx + 1}</div>
                <strong style={{ fontSize: '0.92rem' }}>{pr.name}</strong>
                <p style={{ margin: '6px 0', fontSize: '0.8rem', color: 'var(--t30-muted)' }}>{pr.description}</p>
                <div style={{ fontSize: '0.74rem', fontWeight: 600 }}>{pr.technologies}</div>
              </div>
            ))}
          </div>
        )}

        {vis.skills && skillGroups.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '10px', marginTop: '12px' }}>
            {skillGroups.slice(0, 3).map((g) => (
              <div key={g.key} className="pfv-t30-bento-tile">
                <div style={{ fontSize: '0.76rem', fontWeight: 800, color: 'var(--t30-primary)' }}>{g.label}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--t30-muted)', marginTop: '4px' }}>{g.items.join(', ')}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  /* 9. CLEAN TIMELINE — Chronological vertical milestone rail for experience, edu, certs & projects */
  if (template.id === 'clean-timeline') {
    const milestones = [
      ...experience.map((e) => ({ kind: 'Experience', title: `${e.jobTitle} @ ${e.companyName}`, sub: e.duration, desc: e.responsibilities })),
      ...education.map((e) => ({ kind: 'Education', title: e.degreeBranch, sub: `${e.collegeName} • ${e.graduationYear}`, desc: e.additionalEducation })),
      ...projects.map((p) => ({ kind: 'Project Launch', title: p.name, sub: p.technologies, desc: p.description }))
    ];
    return (
      <div className="pfv-t30-inner" style={{ maxWidth: '820px' }}>
        {vis.home && (
          <header style={{ background: 'var(--t30-card-bg)', border: '1px solid var(--t30-border)', borderRadius: '12px', padding: '18px', display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <Avatar personal={personal} initial={initial} className="pfv-t30-avatar-sm" />
            <div style={{ flex: 1 }}>
              <h1 style={{ margin: 0, fontSize: '1.55rem' }}>{fullName}</h1>
              <div style={{ color: 'var(--t30-primary)', fontWeight: 700, fontSize: '0.88rem' }}>{title}</div>
            </div>
            <ContactRow personal={personal} />
          </header>
        )}

        <div className="pfv-t30-spine-wrap">
          {milestones.slice(0, isThumbnail ? 3 : 10).map((m, idx) => (
            <div key={idx} className="pfv-t30-node">
              <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--t30-primary)', textTransform: 'uppercase' }}>{m.kind} {m.sub ? `• ${m.sub}` : ''}</div>
              <strong style={{ fontSize: '0.94rem' }}>{m.title}</strong>
              {m.desc && <p style={{ margin: '4px 0 0', fontSize: '0.82rem', color: 'var(--t30-muted)' }}>{m.desc}</p>}
            </div>
          ))}
        </div>

        {vis.skills && flatSkills.length > 0 && (
          <div style={{ marginTop: '16px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {flatSkills.map((s, i) => <span key={i} className="pfv-t30-chip">{s}</span>)}
          </div>
        )}
      </div>
    );
  }

  /* 10. MODERN ESSENTIAL — Pill float nav + 50/50 split dark/light hero + clean contrast bands */
  return (
    <div className="pfv-t30-inner">
      <nav style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
        <div style={{ background: 'var(--t30-card-bg)', border: '1px solid var(--t30-border)', borderRadius: '999px', padding: '7px 18px', display: 'flex', gap: '16px', fontSize: '0.78rem', fontWeight: 700 }}>
          <span style={{ color: 'var(--t30-primary)' }}>{fullName}</span>
          <span>Work</span><span>Skills</span><span>Contact</span>
        </div>
      </nav>

      {vis.home && (
        <header className="pfv-t30-split-hero">
          <div className="pfv-t30-split-dark">
            <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--t30-primary)', textTransform: 'uppercase' }}>Portfolio</span>
            <h1 style={{ margin: 0, fontSize: '1.8rem', color: '#ffffff' }}>{fullName}</h1>
            <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>{title}</div>
          </div>
          <div className="pfv-t30-split-light">
            <Avatar personal={personal} initial={initial} className="pfv-t30-avatar-lg" />
            {vis.about && <p style={{ margin: '6px 0 0', fontSize: '0.8rem', color: 'var(--t30-muted)' }}>{about}</p>}
          </div>
        </header>
      )}

      {vis.skills && flatSkills.length > 0 && (
        <section style={{ marginTop: '16px', display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
          {flatSkills.map((s, i) => (
            <span key={i} style={{ background: 'var(--t30-secondary)', color: '#ffffff', padding: '5px 12px', borderRadius: '999px', fontSize: '0.74rem', fontWeight: 700 }}>{s}</span>
          ))}
        </section>
      )}

      {vis.projects && projects.length > 0 && (
        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '12px', marginTop: '16px' }}>
          {projects.map((pr, idx) => (
            <div key={idx} style={{ background: 'var(--t30-card-bg)', border: '1px solid var(--t30-border)', borderRadius: '14px', padding: '16px' }}>
              <strong style={{ fontSize: '0.94rem' }}>{pr.name}</strong>
              <p style={{ margin: '6px 0', fontSize: '0.82rem', color: 'var(--t30-muted)' }}>{pr.description}</p>
              <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--t30-primary)' }}>{pr.technologies}</div>
              {!isThumbnail && (
                <div className="pfv-t30-links-row">
                  {pr.githubUrl && <a href={pr.githubUrl} target="_blank" rel="noreferrer"><GitBranch size={12} /> Code</a>}
                  {pr.liveDemoUrl && <a href={pr.liveDemoUrl} target="_blank" rel="noreferrer"><ExternalLink size={12} /> Demo</a>}
                </div>
              )}
            </div>
          ))}
        </section>
      )}

      {(vis.experience || vis.education || vis.certifications) && (
        <section style={{ marginTop: '16px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
          {vis.experience && experience.map((ex, i) => (
            <div key={i} style={{ background: 'var(--t30-card-bg)', border: '1px solid var(--t30-border)', borderRadius: '12px', padding: '12px', fontSize: '0.8rem' }}>
              <Briefcase size={13} style={{ color: 'var(--t30-primary)' }} /> <strong>{ex.jobTitle}</strong> — {ex.companyName}
            </div>
          ))}
          {vis.education && education.map((ed, i) => (
            <div key={i} style={{ background: 'var(--t30-card-bg)', border: '1px solid var(--t30-border)', borderRadius: '12px', padding: '12px', fontSize: '0.8rem' }}>
              <Award size={13} style={{ color: 'var(--t30-primary)' }} /> <strong>{ed.degreeBranch}</strong> — {ed.collegeName}
            </div>
          ))}
        </section>
      )}

      {vis.contact && <footer style={{ marginTop: '16px' }}><ContactRow personal={personal} /></footer>}
    </div>
  );
}

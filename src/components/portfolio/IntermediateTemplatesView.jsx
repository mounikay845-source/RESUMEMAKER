import React from 'react';
import { Award, Briefcase, Code2, Cpu, ExternalLink, GitBranch, Layers, Link2, Mail, MapPin, Sparkles, Terminal } from 'lucide-react';

function Avatar({ personal, initial, className = 'pfv-t30-avatar-lg', style }) {
  return personal.profilePhoto ? (
    <img src={personal.profilePhoto} alt={personal.fullName || 'Profile'} className={className} style={style} />
  ) : (
    <div className={className} style={{ background: 'var(--t30-primary)', color: '#ffffff', ...style }}>
      {initial}
    </div>
  );
}

export default function IntermediateTemplatesView({ ctx }) {
  const { template, vis, personal, fullName, title, about, initial, skillGroups, flatSkills, projects, education, experience, certifications, isThumbnail } = ctx;

  /* 1. MODERN DEVELOPER — 60/40 split hero w/ portrait ring + tech badges, asymmetric 7/5 work-stack */
  if (template.id === 'modern-developer') {
    return (
      <div className="pfv-t30-inner">
        <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: 'var(--t30-primary)' }} />
            <strong>{fullName}</strong>
          </div>
          <div className="pfv-t30-nav-links"><span>Work</span><span>Stack</span><span>Career</span><span>Contact</span></div>
        </nav>

        {vis.home && (
          <header className="pfv-t30-hero-6040">
            <div>
              <span className="pfv-t30-chip"><Code2 size={12} /> {title}</span>
              <h1 style={{ margin: '10px 0 6px', fontSize: '1.95rem', fontWeight: 800, color: 'var(--t30-hero-text)' }}>{fullName}</h1>
              {vis.about && <p style={{ margin: '0 0 12px', fontSize: '0.86rem', color: 'var(--t30-muted)' }}>{about}</p>}
              {vis.skills && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {flatSkills.slice(0, 6).map((s, i) => <span key={i} className="pfv-t30-chip">{s}</span>)}
                </div>
              )}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
              <div className="pfv-t30-glow-ring">
                <Avatar personal={personal} initial={initial} className="pfv-t30-avatar-lg" style={{ borderColor: '#0f172a' }} />
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--t30-secondary)', fontWeight: 700 }}>{personal.location || 'Developer'}</span>
            </div>
          </header>
        )}

        <div className="pfv-t30-asym-75">
          {vis.projects && (
            <section style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <h3 style={{ margin: 0, fontSize: '0.96rem', color: 'var(--t30-primary)' }}>Featured Builds</h3>
              {projects.map((pr, i) => (
                <div key={i} style={{ background: 'var(--t30-card-bg)', border: '1px solid var(--t30-border)', borderRadius: '14px', padding: '14px' }}>
                  <strong>{pr.name}</strong>
                  <div style={{ fontSize: '0.75rem', color: 'var(--t30-secondary)', marginTop: '2px' }}>{pr.technologies}</div>
                  <p style={{ margin: '6px 0 0', fontSize: '0.82rem', color: 'var(--t30-muted)' }}>{pr.description}</p>
                </div>
              ))}
            </section>
          )}

          <aside style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {vis.skills && skillGroups.length > 0 && (
              <div style={{ background: 'var(--t30-card-bg)', border: '1px solid var(--t30-border)', borderRadius: '14px', padding: '14px' }}>
                <strong style={{ fontSize: '0.88rem', color: 'var(--t30-primary)' }}>Stack Matrix</strong>
                {skillGroups.map((g) => (
                  <div key={g.key} style={{ marginTop: '8px', fontSize: '0.78rem' }}>
                    <div style={{ fontWeight: 700 }}>{g.label}</div>
                    <div style={{ color: 'var(--t30-muted)' }}>{g.items.join(' • ')}</div>
                  </div>
                ))}
              </div>
            )}
            {vis.experience && experience.map((ex, i) => (
              <div key={i} style={{ background: 'var(--t30-card-bg)', border: '1px solid var(--t30-border)', borderRadius: '14px', padding: '14px', fontSize: '0.8rem' }}>
                <strong style={{ color: 'var(--t30-primary)' }}>{ex.jobTitle}</strong>
                <div>{ex.companyName} • {ex.duration}</div>
              </div>
            ))}
          </aside>
        </div>
      </div>
    );
  }

  /* 2. CREATIVE GRADIENT — Gradient full-bleed banner + overlapping white bio card + top-ribbon project cards */
  if (template.id === 'creative-gradient') {
    return (
      <div>
        <header className="pfv-t30-grad-banner">
          <div style={{ maxWidth: '940px', margin: '0 auto' }}>
            <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', fontSize: '0.8rem' }}>
              <strong>{fullName}</strong>
              <div className="pfv-t30-nav-links" style={{ color: '#ffffff' }}><span>Projects</span><span>Skills</span><span>Contact</span></div>
            </nav>
            <h1 style={{ margin: 0, fontSize: '2rem', fontWeight: 800, color: '#ffffff' }}>{fullName}</h1>
            <div style={{ opacity: 0.95, fontWeight: 600 }}>{title}</div>
          </div>
        </header>

        <div className="pfv-t30-inner" style={{ paddingTop: 0 }}>
          {vis.home && (
            <div className="pfv-t30-overlap-card">
              <Avatar personal={personal} initial={initial} className="pfv-t30-avatar-sm" />
              <div style={{ flex: 1 }}>
                {vis.about && <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--t30-muted)' }}>{about}</p>}
              </div>
            </div>
          )}

          {vis.projects && projects.length > 0 && (
            <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '14px' }}>
              {projects.map((pr, idx) => (
                <div key={idx} className="pfv-t30-ribbon-card">
                  <strong style={{ fontSize: '0.94rem' }}>{pr.name}</strong>
                  <p style={{ margin: '6px 0', fontSize: '0.82rem', color: 'var(--t30-muted)' }}>{pr.description}</p>
                  <span className="pfv-t30-chip">{pr.technologies}</span>
                </div>
              ))}
            </section>
          )}

          {vis.skills && flatSkills.length > 0 && (
            <section style={{ marginTop: '16px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {flatSkills.map((s, i) => (
                <span key={i} style={{ background: 'linear-gradient(135deg, var(--t30-primary), var(--t30-secondary))', color: '#ffffff', padding: '5px 12px', borderRadius: '999px', fontSize: '0.74rem', fontWeight: 700 }}>{s}</span>
              ))}
            </section>
          )}
        </div>
      </div>
    );
  }

  /* 3. DARK PROFESSIONAL — Obsidian executive layout with wide split project showcase rows */
  if (template.id === 'dark-professional') {
    return (
      <div className="pfv-t30-inner">
        <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--t30-border)', paddingBottom: '12px' }}>
          <strong style={{ color: 'var(--t30-primary)', letterSpacing: '0.06em' }}>{fullName.toUpperCase()}</strong>
          <div className="pfv-t30-nav-links"><span>Summary</span><span>Portfolio</span><span>Credentials</span></div>
        </nav>

        {vis.home && (
          <header style={{ display: 'grid', gridTemplateColumns: '1.5fr auto', gap: '20px', alignItems: 'center', padding: '24px 0', borderBottom: '1px solid var(--t30-border)' }}>
            <div>
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--t30-primary)', textTransform: 'uppercase' }}>● Executive Engineering</span>
              <h1 style={{ margin: '6px 0', fontSize: '2.1rem', fontWeight: 300 }}>
                <strong style={{ fontWeight: 800 }}>{fullName}</strong> — {title}
              </h1>
              {vis.about && <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--t30-muted)' }}>{about}</p>}
            </div>
            <Avatar personal={personal} initial={initial} className="pfv-t30-avatar-rect" />
          </header>
        )}

        {vis.projects && projects.length > 0 && (
          <section style={{ marginTop: '18px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {projects.map((pr, idx) => (
              <div key={idx} className="pfv-t30-wide-row">
                <div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--t30-primary)', fontWeight: 700 }}>CASE 0{idx + 1}</div>
                  <strong style={{ fontSize: '1rem' }}>{pr.name}</strong>
                </div>
                <div>
                  <p style={{ margin: '0 0 6px', fontSize: '0.82rem', color: 'var(--t30-muted)' }}>{pr.description}</p>
                  <div style={{ fontSize: '0.74rem', color: 'var(--t30-primary)' }}>{pr.technologies}</div>
                </div>
              </div>
            ))}
          </section>
        )}

        {(vis.experience || vis.education) && (
          <section style={{ marginTop: '16px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
            {vis.experience && experience.map((ex, i) => (
              <div key={i} style={{ background: 'var(--t30-card-bg)', border: '1px solid var(--t30-border)', borderRadius: '10px', padding: '14px', fontSize: '0.82rem' }}>
                <strong style={{ color: 'var(--t30-primary)' }}>{ex.jobTitle}</strong>
                <div>{ex.companyName} • {ex.duration}</div>
              </div>
            ))}
            {vis.education && education.map((ed, i) => (
              <div key={`ed-${i}`} style={{ background: 'var(--t30-card-bg)', border: '1px solid var(--t30-border)', borderRadius: '10px', padding: '14px', fontSize: '0.82rem' }}>
                <strong>{ed.degreeBranch}</strong>
                <div style={{ color: 'var(--t30-muted)' }}>{ed.collegeName}</div>
              </div>
            ))}
          </section>
        )}
      </div>
    );
  }

  /* 4. TECH PORTFOLIO — IDE tab bar + terminal hero window + telemetry cards */
  if (template.id === 'tech-portfolio') {
    return (
      <div>
        <nav className="pfv-t30-ide-bar">
          <div className="pfv-t30-ide-tab active">portfolio.tsx</div>
          <div className="pfv-t30-ide-tab">stack.config.ts</div>
          <div className="pfv-t30-ide-tab">deployments.json</div>
          <div className="pfv-t30-ide-tab">career.log</div>
        </nav>

        <div className="pfv-t30-inner" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {vis.home && (
            <div className="pfv-t30-term-win">
              <div className="pfv-t30-term-dots">
                <span className="pfv-t30-term-dot" style={{ background: '#ef4444' }} />
                <span className="pfv-t30-term-dot" style={{ background: '#f59e0b' }} />
                <span className="pfv-t30-term-dot" style={{ background: '#10b981' }} />
                <span style={{ fontSize: '0.72rem', color: 'var(--t30-muted)', marginLeft: '8px' }}>zsh — portfolio</span>
              </div>
              <div style={{ padding: '18px', display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                <Avatar personal={personal} initial={initial} className="pfv-t30-avatar-sm" style={{ borderRadius: '10px' }} />
                <div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--t30-primary)' }}><Terminal size={12} /> $ whoami</div>
                  <h1 style={{ margin: '2px 0', fontSize: '1.55rem' }}>{fullName}</h1>
                  <div style={{ fontSize: '0.84rem', color: 'var(--t30-muted)' }}>{title} — {personal.location || 'Online'}</div>
                </div>
              </div>
            </div>
          )}

          {vis.skills && skillGroups.length > 0 && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '10px' }}>
              {skillGroups.slice(0, 4).map((g) => (
                <div key={g.key} style={{ background: 'var(--t30-card-bg)', border: '1px solid var(--t30-border)', borderRadius: '10px', padding: '12px' }}>
                  <div style={{ fontSize: '0.74rem', color: 'var(--t30-primary)', fontWeight: 700 }}>&lt;{g.label} /&gt;</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--t30-muted)', marginTop: '4px' }}>{g.items.join(', ')}</div>
                </div>
              ))}
            </div>
          )}

          {vis.projects && projects.length > 0 && (
            <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '12px' }}>
              {projects.map((pr, idx) => (
                <div key={idx} style={{ background: 'var(--t30-card-bg)', border: '1px solid var(--t30-border)', borderRadius: '10px', padding: '14px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: '#10b981', marginBottom: '4px' }}>
                    <span>● BUILD PASSING</span><span>v1.{idx + 1}</span>
                  </div>
                  <strong>{pr.name}</strong>
                  <p style={{ margin: '6px 0', fontSize: '0.8rem', color: 'var(--t30-muted)' }}>{pr.description}</p>
                  <div style={{ fontSize: '0.72rem', color: 'var(--t30-primary)' }}>{pr.technologies}</div>
                </div>
              ))}
            </section>
          )}
        </div>
      </div>
    );
  }

  /* 5. SPLIT LAYOUT — Fixed colorful 36% left panel + right featured spotlight & stacked projects */
  if (template.id === 'split-layout') {
    const featured = projects[0];
    const restProjects = projects.slice(1);
    return (
      <div className="pfv-t30-split38">
        <aside className="pfv-t30-split-left">
          <div>
            <Avatar personal={personal} initial={initial} className="pfv-t30-avatar-lg" style={{ borderColor: '#ffffff' }} />
            <h1 style={{ margin: '14px 0 4px', fontSize: '1.55rem', color: '#ffffff' }}>{fullName}</h1>
            <div style={{ fontSize: '0.86rem', opacity: 0.9 }}>{title}</div>
            {vis.about && <p style={{ margin: '12px 0 0', fontSize: '0.8rem', opacity: 0.85 }}>{about}</p>}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.78rem' }}>
            {personal.email && <div><Mail size={12} /> {personal.email}</div>}
            {personal.githubUrl && <div><GitBranch size={12} /> GitHub Connected</div>}
            {personal.linkedinUrl && <div><Link2 size={12} /> LinkedIn Connected</div>}
          </div>
        </aside>

        <main style={{ padding: '22px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {vis.projects && featured && (
            <div className="pfv-t30-featured-proj">
              <span className="pfv-t30-chip"><Sparkles size={11} /> Spotlight Project</span>
              <h3 style={{ margin: '8px 0 4px' }}>{featured.name}</h3>
              <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--t30-muted)' }}>{featured.description}</p>
            </div>
          )}

          {vis.projects && restProjects.length > 0 && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
              {restProjects.map((pr, idx) => (
                <div key={idx} style={{ background: 'var(--t30-card-bg)', border: '1px solid var(--t30-border)', borderRadius: '12px', padding: '14px' }}>
                  <strong>{pr.name}</strong>
                  <p style={{ margin: '4px 0 0', fontSize: '0.8rem', color: 'var(--t30-muted)' }}>{pr.description}</p>
                </div>
              ))}
            </div>
          )}

          {vis.skills && flatSkills.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {flatSkills.map((s, i) => <span key={i} className="pfv-t30-chip">{s}</span>)}
            </div>
          )}
        </main>
      </div>
    );
  }

  /* 6. GLASSMORPHISM — Frosted glass island nav + glowing backdrop spheres + glass bento panes */
  if (template.id === 'glassmorphism') {
    return (
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="pfv-t30-orb" style={{ width: '220px', height: '220px', top: '-40px', left: '-30px', background: 'var(--t30-primary)' }} />
        <div className="pfv-t30-orb" style={{ width: '240px', height: '240px', bottom: '-50px', right: '-40px', background: 'var(--t30-secondary)' }} />

        <div className="pfv-t30-inner" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <nav className="pfv-t30-glass-pane" style={{ padding: '10px 18px', borderRadius: '999px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong>{fullName}</strong>
            <div className="pfv-t30-nav-links"><span>Glass</span><span>Work</span><span>Stack</span></div>
          </nav>

          {vis.home && (
            <header className="pfv-t30-glass-pane" style={{ display: 'flex', alignItems: 'center', gap: '18px', flexWrap: 'wrap' }}>
              <Avatar personal={personal} initial={initial} className="pfv-t30-avatar-lg" style={{ borderColor: 'rgba(255,255,255,0.65)' }} />
              <div style={{ flex: 1 }}>
                <h1 style={{ margin: 0, fontSize: '1.8rem' }}>{fullName}</h1>
                <div style={{ color: 'var(--t30-primary)', fontWeight: 700 }}>{title}</div>
                {vis.about && <p style={{ margin: '6px 0 0', fontSize: '0.84rem', color: 'var(--t30-muted)' }}>{about}</p>}
              </div>
            </header>
          )}

          {vis.projects && projects.length > 0 && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '14px' }}>
              {projects.map((pr, idx) => (
                <div key={idx} className="pfv-t30-glass-pane">
                  <strong>{pr.name}</strong>
                  <p style={{ margin: '6px 0', fontSize: '0.8rem', color: 'var(--t30-muted)' }}>{pr.description}</p>
                  <span className="pfv-t30-chip">{pr.technologies}</span>
                </div>
              ))}
            </div>
          )}

          {vis.skills && flatSkills.length > 0 && (
            <div className="pfv-t30-glass-pane" style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
              {flatSkills.map((s, i) => <span key={i} className="pfv-t30-chip">{s}</span>)}
            </div>
          )}
        </div>
      </div>
    );
  }

  /* 7. INTERACTIVE CARDS — Card deck hero w/ metric counters + top-bar animated reveal cards */
  if (template.id === 'interactive-cards') {
    return (
      <div className="pfv-t30-inner" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {vis.home && (
          <header className="pfv-t30-int-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
              <Avatar personal={personal} initial={initial} className="pfv-t30-avatar-sm" />
              <div>
                <h1 style={{ margin: 0, fontSize: '1.65rem' }}>{fullName}</h1>
                <div style={{ fontWeight: 700, color: 'var(--t30-primary)' }}>{title}</div>
              </div>
            </div>
            <div className="pfv-t30-metrics-strip">
              <div className="pfv-t30-stat-box"><strong>{projects.length}</strong><div style={{ fontSize: '0.72rem' }}>Projects</div></div>
              <div className="pfv-t30-stat-box"><strong>{flatSkills.length}</strong><div style={{ fontSize: '0.72rem' }}>Skills</div></div>
              <div className="pfv-t30-stat-box"><strong>{experience.length}</strong><div style={{ fontSize: '0.72rem' }}>Roles</div></div>
            </div>
          </header>
        )}

        {vis.projects && projects.length > 0 && (
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '14px' }}>
            {projects.map((pr, idx) => (
              <div key={idx} className="pfv-t30-int-card">
                <strong style={{ fontSize: '0.96rem' }}>{pr.name}</strong>
                <p style={{ margin: '6px 0', fontSize: '0.82rem', color: 'var(--t30-muted)' }}>{pr.description}</p>
                <span className="pfv-t30-chip">{pr.technologies}</span>
              </div>
            ))}
          </section>
        )}

        {vis.skills && flatSkills.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
            {flatSkills.map((s, i) => <span key={i} className="pfv-t30-chip">{s}</span>)}
          </div>
        )}
      </div>
    );
  }

  /* 8. BLUE ACCENT — Geometric editorial hero + numbered index section bands */
  if (template.id === 'blue-accent') {
    return (
      <div className="pfv-t30-inner">
        <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ width: '16px', height: '16px', background: 'var(--t30-primary)', display: 'inline-block', borderRadius: '4px' }} />
            <strong>{fullName}</strong>
          </div>
          <div className="pfv-t30-nav-links"><span>01 About</span><span>02 Projects</span><span>03 Stack</span></div>
        </nav>

        {vis.home && (
          <header className="pfv-t30-geo-hero">
            <div>
              <div style={{ fontSize: '0.74rem', fontWeight: 800, color: 'var(--t30-primary)', letterSpacing: '0.08em' }}>ARCHITECTURAL PORTFOLIO</div>
              <h1 style={{ margin: '6px 0', fontSize: '1.85rem' }}>{fullName}</h1>
              <div style={{ fontWeight: 600, color: 'var(--t30-muted)' }}>{title}</div>
            </div>
            <Avatar personal={personal} initial={initial} className="pfv-t30-avatar-lg" />
          </header>
        )}

        {vis.about && (
          <div className="pfv-t30-index-band" style={{ marginTop: '14px' }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--t30-primary)' }}>01 / ABOUT</div>
            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--t30-muted)' }}>{about}</p>
          </div>
        )}

        {vis.projects && projects.length > 0 && (
          <div className="pfv-t30-index-band">
            <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--t30-primary)' }}>02 / WORK</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {projects.map((pr, idx) => (
                <div key={idx} style={{ background: 'var(--t30-card-bg)', border: '1px solid var(--t30-border)', borderRadius: '10px', padding: '14px' }}>
                  <strong>{pr.name}</strong> — <span style={{ color: 'var(--t30-primary)', fontSize: '0.78rem' }}>{pr.technologies}</span>
                  <p style={{ margin: '4px 0 0', fontSize: '0.82rem', color: 'var(--t30-muted)' }}>{pr.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  /* 9. PROFESSIONAL GRID — Swiss boxed header + uneven interlocking bento grid */
  if (template.id === 'professional-grid') {
    const firstProj = projects[0];
    const extraProjs = projects.slice(1);
    return (
      <div>
        <nav className="pfv-t30-swiss-nav">
          <div style={{ padding: '10px 18px', fontWeight: 800, borderRight: '1px solid var(--t30-border)' }}>{fullName}</div>
          <div style={{ padding: '10px 18px', fontSize: '0.78rem', color: 'var(--t30-primary)', fontWeight: 700 }}>{title}</div>
        </nav>

        <div className="pfv-t30-inner">
          {vis.home && (
            <div className="pfv-t30-swiss-hero">
              <div style={{ background: 'var(--t30-card-bg)', border: '1px solid var(--t30-border)', padding: '18px' }}>
                <h1 style={{ margin: '0 0 6px', fontSize: '1.65rem' }}>{fullName}</h1>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--t30-muted)' }}>{about}</p>
              </div>
              <div style={{ background: 'var(--t30-primary)', color: '#ffffff', padding: '18px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: '8px' }}>
                <Avatar personal={personal} initial={initial} className="pfv-t30-avatar-sm" style={{ borderColor: '#ffffff' }} />
                <strong style={{ fontSize: '0.82rem' }}>{personal.location || 'Available'}</strong>
              </div>
            </div>
          )}

          {vis.projects && projects.length > 0 && (
            <div className="pfv-t30-swiss-bento">
              {firstProj && (
                <div className="pfv-t30-span2" style={{ background: 'var(--t30-card-bg)', border: '1px solid var(--t30-border)', padding: '16px' }}>
                  <span style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--t30-primary)' }}>FEATURED CASE STUDY</span>
                  <h3 style={{ margin: '4px 0' }}>{firstProj.name}</h3>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--t30-muted)' }}>{firstProj.description}</p>
                </div>
              )}
              {extraProjs.map((pr, idx) => (
                <div key={idx} style={{ background: 'var(--t30-card-bg)', border: '1px solid var(--t30-border)', padding: '14px' }}>
                  <strong>{pr.name}</strong>
                  <p style={{ margin: '4px 0 0', fontSize: '0.78rem', color: 'var(--t30-muted)' }}>{pr.description}</p>
                </div>
              ))}
            </div>
          )}

          {vis.skills && flatSkills.length > 0 && (
            <div style={{ marginTop: '12px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {flatSkills.map((s, i) => <span key={i} className="pfv-t30-chip">{s}</span>)}
            </div>
          )}
        </div>
      </div>
    );
  }

  /* 10. ANIMATED PORTFOLIO — Kinetic float hero + horizontal snap project carousel track + motion tags */
  return (
    <div className="pfv-t30-inner" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--t30-border)', paddingBottom: '10px' }}>
        <strong style={{ color: 'var(--t30-primary)' }}>✦ {fullName}</strong>
        <div className="pfv-t30-nav-links"><span>Showcase</span><span>Motion Stack</span><span>Journey</span></div>
      </nav>

      {vis.home && (
        <header style={{ background: 'var(--t30-hero-bg)', borderRadius: '18px', padding: '24px', border: '1px solid var(--t30-border)', display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
          <div className="pfv-t30-float-avatar">
            <Avatar personal={personal} initial={initial} className="pfv-t30-avatar-lg" />
          </div>
          <div style={{ flex: 1 }}>
            <span className="pfv-t30-chip"><Layers size={11} /> Motion Showcase</span>
            <h1 style={{ margin: '6px 0 4px', fontSize: '1.85rem', color: '#ffffff' }}>{fullName}</h1>
            <div style={{ color: 'var(--t30-muted)', fontSize: '0.88rem' }}>{title}</div>
          </div>
        </header>
      )}

      {vis.projects && projects.length > 0 && (
        <section>
          <div style={{ fontSize: '0.76rem', fontWeight: 800, color: 'var(--t30-primary)', marginBottom: '8px', textTransform: 'uppercase' }}>Horizontal Project Showcase →</div>
          <div className="pfv-t30-h-track">
            {projects.map((pr, idx) => (
              <article key={idx} className="pfv-t30-h-card">
                <strong style={{ color: 'var(--t30-primary)' }}>{pr.name}</strong>
                <p style={{ margin: '6px 0', fontSize: '0.8rem', color: 'var(--t30-muted)' }}>{pr.description}</p>
                <span className="pfv-t30-chip">{pr.technologies}</span>
              </article>
            ))}
          </div>
        </section>
      )}

      {vis.skills && flatSkills.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
          {flatSkills.map((s, i) => <span key={i} className="pfv-t30-chip">{s}</span>)}
        </div>
      )}

      {(vis.experience || vis.certifications) && (
        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
          {vis.experience && experience.map((ex, i) => (
            <div key={i} style={{ background: 'var(--t30-card-bg)', border: '1px solid var(--t30-border)', borderRadius: '14px', padding: '14px', fontSize: '0.8rem' }}>
              <Briefcase size={13} style={{ color: 'var(--t30-primary)' }} /> <strong>{ex.jobTitle}</strong> — {ex.companyName}
            </div>
          ))}
          {vis.certifications && certifications.map((c, i) => (
            <div key={i} style={{ background: 'var(--t30-card-bg)', border: '1px solid var(--t30-border)', borderRadius: '14px', padding: '14px', fontSize: '0.8rem' }}>
              <Award size={13} style={{ color: 'var(--t30-secondary)' }} /> <strong>{c.title}</strong> — {c.issuer}
            </div>
          ))}
        </section>
      )}

      {!isThumbnail && vis.contact && (
        <footer style={{ borderTop: '1px solid var(--t30-border)', paddingTop: '12px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', fontSize: '0.8rem' }}>
          <span><Mail size={12} /> {personal.email}</span>
          <span><MapPin size={12} /> {personal.location}</span>
          {personal.liveDemoUrl || (personal.githubUrl && <a href={personal.githubUrl} target="_blank" rel="noreferrer"><ExternalLink size={12} /> GitHub</a>)}
          <span style={{ color: 'var(--t30-primary)' }}><Cpu size={12} /> Ready to collaborate</span>
        </footer>
      )}
    </div>
  );
}

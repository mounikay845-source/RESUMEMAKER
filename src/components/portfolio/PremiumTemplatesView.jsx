import React, { useState } from 'react';
import { Award, Briefcase, Command, Cpu, ExternalLink, GitBranch, Link2, Mail, MapPin, Sparkles } from 'lucide-react';

function Avatar({ personal, initial, className = 'pfv-t30-avatar-lg', style }) {
  return personal.profilePhoto ? (
    <img src={personal.profilePhoto} alt={personal.fullName || 'Profile'} className={className} style={style} />
  ) : (
    <div className={className} style={{ background: 'var(--t30-primary)', color: '#ffffff', ...style }}>
      {initial}
    </div>
  );
}

export default function PremiumTemplatesView({ ctx }) {
  const { template, vis, personal, fullName, title, about, initial, skillGroups, flatSkills, projects, education, experience, certifications, isThumbnail } = ctx;

  // Interactive 3D tilt & pointer spotlight state for full interactive preview
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [spot, setSpot] = useState({ x: 50, y: 30 });

  const handle3dMove = (e) => {
    if (isThumbnail) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: Number((-py * 8).toFixed(2)), ry: Number((px * 8).toFixed(2)) });
  };

  const handleSpotMove = (e) => {
    if (isThumbnail) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: Math.round(((e.clientX - rect.left) / rect.width) * 100),
      y: Math.round(((e.clientY - rect.top) / rect.height) * 100)
    });
  };

  /* 1. LUXURY DARK — Cinematic noir display typography + numbered gold hairline plates */
  if (template.id === 'luxury-dark') {
    return (
      <div>
        <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 26px', borderBottom: '1px solid var(--t30-border)', fontSize: '0.76rem', letterSpacing: '0.18em' }}>
          <strong style={{ color: 'var(--t30-primary)' }}>{initial} // MONOGRAPH</strong>
          <div className="pfv-t30-nav-links"><span>PLATES</span><span>CRAFT</span><span>INQUIRE</span></div>
        </nav>

        {vis.home && (
          <header className="pfv-t30-noir-hero">
            <div>
              <div style={{ fontSize: '0.74rem', letterSpacing: '0.2em', color: 'var(--t30-primary)' }}>CURATED EDITION</div>
              <h1>{fullName}</h1>
              <div style={{ fontStyle: 'italic', fontSize: '1.05rem', color: 'var(--t30-secondary)', marginBottom: '10px' }}>{title}</div>
              {vis.about && <p style={{ margin: 0, maxWidth: '560px', fontSize: '0.86rem', color: 'var(--t30-muted)' }}>{about}</p>}
            </div>
            <Avatar personal={personal} initial={initial} className="pfv-t30-avatar-rect" style={{ borderColor: 'var(--t30-primary)' }} />
          </header>
        )}

        <div className="pfv-t30-inner">
          {vis.projects && projects.map((pr, idx) => (
            <div key={idx} className="pfv-t30-noir-plate">
              <div style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--t30-primary)' }}>0{idx + 1}</div>
              <div>
                <strong style={{ fontSize: '1.04rem' }}>{pr.name}</strong>
                <div style={{ fontSize: '0.76rem', color: 'var(--t30-secondary)', marginTop: '2px' }}>{pr.technologies}</div>
                <p style={{ margin: '6px 0 0', fontSize: '0.84rem', color: 'var(--t30-muted)' }}>{pr.description}</p>
              </div>
            </div>
          ))}

          {vis.skills && flatSkills.length > 0 && (
            <div style={{ marginTop: '18px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {flatSkills.map((s, i) => <span key={i} className="pfv-t30-chip">{s}</span>)}
            </div>
          )}
        </div>
      </div>
    );
  }

  /* 2. EXECUTIVE PORTFOLIO — Broadsheet monograph rail + impact dossiers */
  if (template.id === 'executive-portfolio') {
    return (
      <div className="pfv-t30-inner">
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--t30-primary)', borderBottom: '1px solid var(--t30-border)', paddingBottom: '8px' }}>
          <span>Executive Leadership Monograph</span>
          <span>{personal.location || 'Global'}</span>
        </div>

        <div className="pfv-t30-exec-grid">
          <aside className="pfv-t30-dossier-card">
            <Avatar personal={personal} initial={initial} className="pfv-t30-avatar-lg" />
            <h1 style={{ margin: '12px 0 4px', fontSize: '1.5rem' }}>{fullName}</h1>
            <div style={{ color: 'var(--t30-primary)', fontWeight: 700, fontSize: '0.86rem', marginBottom: '12px' }}>{title}</div>
            {vis.skills && skillGroups.slice(0, 3).map((g) => (
              <div key={g.key} style={{ marginTop: '10px', borderTop: '1px solid var(--t30-border)', paddingTop: '8px', fontSize: '0.78rem' }}>
                <strong style={{ color: 'var(--t30-primary)' }}>{g.label}</strong>
                <div style={{ color: 'var(--t30-muted)' }}>{g.items.join(', ')}</div>
              </div>
            ))}
          </aside>

          <main style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {vis.about && (
              <div className="pfv-t30-dossier-card">
                <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--t30-primary)', textTransform: 'uppercase' }}>Executive Brief</div>
                <p style={{ margin: '6px 0 0', fontSize: '0.86rem', color: 'var(--t30-muted)' }}>{about}</p>
              </div>
            )}
            {vis.projects && projects.map((pr, idx) => (
              <div key={idx} className="pfv-t30-dossier-card">
                <strong>{pr.name}</strong>
                <div style={{ fontSize: '0.74rem', color: 'var(--t30-primary)', margin: '2px 0 6px' }}>{pr.technologies}</div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--t30-muted)' }}>{pr.description}</p>
              </div>
            ))}
          </main>
        </div>
      </div>
    );
  }

  /* 3. NEON DEVELOPER — Cyber grid + rotating neon ring + chamfered HUD cards */
  if (template.id === 'neon-developer') {
    return (
      <div className="pfv-t30-inner" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.76rem', color: 'var(--t30-primary)' }}>
          <span>[ SYS.{fullName.toUpperCase()} ]</span>
          <div className="pfv-t30-nav-links"><span>[ MODULES ]</span><span>[ TELEMETRY ]</span><span>[ UPLINK ]</span></div>
        </nav>

        {vis.home && (
          <header className="pfv-t30-hud-card" style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
            <div className="pfv-t30-neon-ring-wrap">
              <div className="pfv-t30-neon-ring-spin" />
              <Avatar personal={personal} initial={initial} className="pfv-t30-avatar-lg" style={{ width: '84px', height: '84px' }} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--t30-secondary)', fontWeight: 700 }}>// NEON.INTERFACE ONLINE</div>
              <h1 style={{ margin: '4px 0', fontSize: '1.8rem' }}>{fullName}</h1>
              <div style={{ color: 'var(--t30-primary)', fontWeight: 700 }}>{title}</div>
            </div>
          </header>
        )}

        {vis.projects && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '14px' }}>
            {projects.map((pr, idx) => (
              <div key={idx} className="pfv-t30-hud-card">
                <div style={{ fontSize: '0.7rem', color: 'var(--t30-secondary)' }}>NODE_0{idx + 1}</div>
                <strong>{pr.name}</strong>
                <p style={{ margin: '6px 0', fontSize: '0.8rem', color: 'var(--t30-muted)' }}>{pr.description}</p>
                <span className="pfv-t30-chip">{pr.technologies}</span>
              </div>
            ))}
          </div>
        )}

        {vis.skills && flatSkills.length > 0 && (
          <div className="pfv-t30-hud-card" style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
            {flatSkills.map((s, i) => <span key={i} className="pfv-t30-chip">{s}</span>)}
          </div>
        )}
      </div>
    );
  }

  /* 4. 3D INTERACTIVE — Pointer-tilt perspective hero stage + Z-depth layered deck cards */
  if (template.id === '3d-interactive') {
    return (
      <div className="pfv-t30-inner pfv-t30-stage" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        {vis.home && (
          <header
            className="pfv-t30-tilt-hero"
            onMouseMove={handle3dMove}
            onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
            style={{ transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '18px', flexWrap: 'wrap' }}>
              <Avatar personal={personal} initial={initial} className="pfv-t30-avatar-lg" />
              <div style={{ flex: 1 }}>
                <span className="pfv-t30-chip"><Sparkles size={11} /> Interactive 3D Stage</span>
                <h1 style={{ margin: '6px 0 4px', fontSize: '1.9rem' }}>{fullName}</h1>
                <div style={{ color: 'var(--t30-secondary)', fontWeight: 700 }}>{title}</div>
                {vis.about && <p style={{ margin: '8px 0 0', fontSize: '0.84rem', color: 'var(--t30-muted)' }}>{about}</p>}
              </div>
            </div>
          </header>
        )}

        {vis.projects && (
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '16px' }}>
            {projects.map((pr, idx) => (
              <div key={idx} className="pfv-t30-deck-card">
                <strong style={{ fontSize: '0.96rem', color: '#ffffff' }}>{pr.name}</strong>
                <p style={{ margin: '6px 0', fontSize: '0.8rem', color: 'var(--t30-muted)' }}>{pr.description}</p>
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

  /* 5. CREATIVE STUDIO — Rotated studio stamp + offset brutalist hard-shadow masonry cards */
  if (template.id === 'creative-studio') {
    return (
      <div className="pfv-t30-inner" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="pfv-t30-studio-stamp">STUDIO // {initial}</span>
          <div className="pfv-t30-nav-links"><span>ARCHIVE</span><span>INDEX</span><span>SAY HI</span></div>
        </nav>

        {vis.home && (
          <header className="pfv-t30-brutal-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '18px', flexWrap: 'wrap' }}>
            <div>
              <h1 style={{ margin: 0, fontSize: '2rem', fontWeight: 900 }}>{fullName.toUpperCase()}</h1>
              <div style={{ color: 'var(--t30-secondary)', fontWeight: 700, marginTop: '4px' }}>{title}</div>
              {vis.about && <p style={{ margin: '8px 0 0', maxWidth: '520px', fontSize: '0.84rem', color: 'var(--t30-muted)' }}>{about}</p>}
            </div>
            <Avatar personal={personal} initial={initial} className="pfv-t30-avatar-rect" />
          </header>
        )}

        {vis.projects && (
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '18px' }}>
            {projects.map((pr, idx) => (
              <div key={idx} className="pfv-t30-brutal-card" style={{ marginTop: idx % 2 === 1 ? '10px' : '0' }}>
                <strong style={{ fontSize: '1rem', color: 'var(--t30-secondary)' }}>{pr.name}</strong>
                <p style={{ margin: '6px 0', fontSize: '0.82rem', color: 'var(--t30-muted)' }}>{pr.description}</p>
                <div style={{ fontSize: '0.74rem', fontWeight: 800, color: 'var(--t30-primary)' }}>{pr.technologies}</div>
              </div>
            ))}
          </section>
        )}
      </div>
    );
  }

  /* 6. GLASS PREMIUM — Crystalline stacked frosted layers over prismatic mesh */
  if (template.id === 'glass-premium') {
    return (
      <div className="pfv-t30-inner" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <nav className="pfv-t30-crystal-card" style={{ padding: '10px 18px', borderRadius: '999px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <strong style={{ color: 'var(--t30-primary)' }}>◆ {fullName}</strong>
          <div className="pfv-t30-nav-links"><span>Overview</span><span>Creations</span><span>Contact</span></div>
        </nav>

        {vis.home && (
          <header className="pfv-t30-crystal-card" style={{ display: 'grid', gridTemplateColumns: 'auto minmax(0, 1fr)', gap: '18px', alignItems: 'center' }}>
            <Avatar personal={personal} initial={initial} className="pfv-t30-avatar-lg" style={{ borderColor: 'var(--t30-primary)' }} />
            <div>
              <span className="pfv-t30-chip">Crystalline Edition</span>
              <h1 style={{ margin: '6px 0 4px', fontSize: '1.85rem' }}>{fullName}</h1>
              <div style={{ color: 'var(--t30-secondary)', fontWeight: 600 }}>{title}</div>
            </div>
          </header>
        )}

        {vis.projects && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '14px' }}>
            {projects.map((pr, idx) => (
              <div key={idx} className="pfv-t30-crystal-card">
                <strong>{pr.name}</strong>
                <p style={{ margin: '6px 0', fontSize: '0.82rem', color: 'var(--t30-muted)' }}>{pr.description}</p>
                <span className="pfv-t30-chip">{pr.technologies}</span>
              </div>
            ))}
          </div>
        )}

        {vis.skills && flatSkills.length > 0 && (
          <div className="pfv-t30-crystal-card" style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
            {flatSkills.map((s, i) => <span key={i} className="pfv-t30-chip">{s}</span>)}
          </div>
        )}
      </div>
    );
  }

  /* 7. ELEGANT EDITORIAL — Magazine cover masthead, drop-cap column, exhibition plates */
  if (template.id === 'elegant-editorial') {
    return (
      <div className="pfv-t30-inner">
        <div className="pfv-t30-masthead">
          <span>ISSUE NO. 01</span>
          <strong>{fullName}</strong>
          <span>PORTFOLIO</span>
        </div>

        {vis.home && (
          <header style={{ padding: '22px 0', borderBottom: '1px solid var(--t30-border)', display: 'grid', gridTemplateColumns: '1.5fr auto', gap: '20px', alignItems: 'center' }}>
            <div>
              <h1 style={{ margin: 0, fontSize: '2.3rem', lineHeight: 1.05 }}>{fullName}</h1>
              <div style={{ fontStyle: 'italic', color: 'var(--t30-muted)', marginTop: '6px' }}>{title}</div>
            </div>
            <Avatar personal={personal} initial={initial} className="pfv-t30-avatar-rect" />
          </header>
        )}

        {vis.about && (
          <section className="pfv-t30-editorial-cols" style={{ padding: '18px 0', borderBottom: '1px solid var(--t30-border)' }}>
            <p className="pfv-t30-dropcap" style={{ margin: 0, fontSize: '0.88rem', color: 'var(--t30-muted)' }}>{about}</p>
            <div style={{ borderLeft: '2px solid var(--t30-secondary)', paddingLeft: '14px', fontStyle: 'italic', fontSize: '0.94rem' }}>
              &ldquo;{personal.summaryTagline || about}&rdquo;
            </div>
          </section>
        )}

        {vis.projects && (
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '16px', paddingTop: '16px' }}>
            {projects.map((pr, idx) => (
              <div key={idx} style={{ background: 'var(--t30-card-bg)', border: '1px solid var(--t30-border)', padding: '16px' }}>
                <div style={{ fontSize: '0.72rem', letterSpacing: '0.14em', color: 'var(--t30-secondary)' }}>PLATE {idx + 1}</div>
                <strong style={{ fontSize: '1rem' }}>{pr.name}</strong>
                <p style={{ margin: '6px 0 0', fontSize: '0.82rem', color: 'var(--t30-muted)' }}>{pr.description}</p>
              </div>
            ))}
          </section>
        )}
      </div>
    );
  }

  /* 8. ADVANCED MOTION — Kinetic gradient typography + horizontal exhibition reel + floating dock */
  if (template.id === 'advanced-motion') {
    return (
      <div className="pfv-t30-inner" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        {vis.home && (
          <header style={{ background: 'var(--t30-hero-bg)', border: '1px solid var(--t30-border)', borderRadius: '20px', padding: '26px', textAlign: 'center' }}>
            <Avatar personal={personal} initial={initial} className="pfv-t30-avatar-lg" />
            <div className="pfv-t30-kinetic-title">{fullName}</div>
            <div style={{ fontWeight: 600, color: '#ffffff' }}>{title}</div>
          </header>
        )}

        {vis.projects && (
          <section>
            <div style={{ fontSize: '0.76rem', fontWeight: 800, color: 'var(--t30-secondary)', marginBottom: '8px' }}>KINETIC PROJECT REEL →</div>
            <div className="pfv-t30-reel">
              {projects.map((pr, idx) => (
                <div key={idx} className="pfv-t30-reel-card">
                  <strong>{pr.name}</strong>
                  <p style={{ margin: '6px 0', fontSize: '0.8rem', color: 'var(--t30-muted)' }}>{pr.description}</p>
                  <span className="pfv-t30-chip">{pr.technologies}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {vis.skills && flatSkills.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
            {flatSkills.map((s, i) => <span key={i} className="pfv-t30-chip">{s}</span>)}
          </div>
        )}

        <nav style={{ margin: '4px auto 0', background: 'rgba(20,20,25,0.9)', border: '1px solid var(--t30-border)', borderRadius: '999px', padding: '8px 18px', display: 'inline-flex', gap: '16px', fontSize: '0.76rem' }}>
          <span>Home</span><span>Reel</span><span>Stack</span><span>Connect</span>
        </nav>
      </div>
    );
  }

  /* 9. LUXURY GRADIENT — Flowing aurora medallion centerpiece + jewel-trimmed showcase cards */
  if (template.id === 'luxury-gradient') {
    return (
      <div className="pfv-t30-inner pfv-t30-aurora-bg" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        {vis.home && (
          <header className="pfv-t30-medallion">
            <Avatar personal={personal} initial={initial} className="pfv-t30-avatar-lg" style={{ borderColor: 'var(--t30-secondary)' }} />
            <h1 style={{ margin: '10px 0 4px', fontSize: '2rem' }}>{fullName}</h1>
            <div style={{ color: 'var(--t30-secondary)', fontWeight: 700 }}>{title}</div>
            {vis.about && <p style={{ maxWidth: '580px', margin: '10px auto 0', fontSize: '0.84rem', color: 'var(--t30-muted)' }}>{about}</p>}
          </header>
        )}

        {vis.projects && (
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '14px' }}>
            {projects.map((pr, idx) => (
              <div key={idx} style={{ background: 'var(--t30-card-bg)', border: '1px solid var(--t30-border)', borderRadius: '18px', padding: '18px' }}>
                <strong style={{ color: 'var(--t30-secondary)' }}>{pr.name}</strong>
                <p style={{ margin: '6px 0', fontSize: '0.82rem', color: 'var(--t30-muted)' }}>{pr.description}</p>
                <span className="pfv-t30-chip">{pr.technologies}</span>
              </div>
            ))}
          </section>
        )}

        {vis.skills && flatSkills.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px' }}>
            {flatSkills.map((s, i) => <span key={i} className="pfv-t30-chip">{s}</span>)}
          </div>
        )}
      </div>
    );
  }

  /* 10. ELITE DEVELOPER — Command bar + pointer-spotlight cockpit + crosshair engineering tiles */
  return (
    <div
      onMouseMove={handleSpotMove}
      style={{
        background: isThumbnail
          ? undefined
          : `radial-gradient(520px circle at ${spot.x}% ${spot.y}%, rgba(16,185,129,0.12), transparent 60%)`
      }}
    >
      <nav className="pfv-t30-cmd-bar">
        <span style={{ color: 'var(--t30-primary)', fontWeight: 700 }}>
          <Command size={12} style={{ verticalAlign: 'middle' }} /> {fullName.toLowerCase().replace(/\s+/g, '.')}.dev
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.72rem' }}>
          <span style={{ color: '#10b981' }}>● PRODUCTION READY</span>
          <span style={{ border: '1px solid var(--t30-border)', padding: '2px 7px', borderRadius: '5px' }}>⌘K</span>
        </div>
      </nav>

      <div className="pfv-t30-inner" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {vis.home && (
          <header className="pfv-t30-crosshair-card" style={{ display: 'grid', gridTemplateColumns: '1.5fr auto', gap: '16px', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '0.72rem', color: 'var(--t30-primary)' }}><Cpu size={12} /> SYSTEM ARCHITECT</div>
              <h1 style={{ margin: '4px 0', fontSize: '1.75rem' }}>{fullName}</h1>
              <div style={{ color: 'var(--t30-muted)', fontSize: '0.86rem' }}>{title}</div>
              {vis.about && <p style={{ margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--t30-muted)' }}>{about}</p>}
            </div>
            <Avatar personal={personal} initial={initial} className="pfv-t30-avatar-lg" style={{ borderRadius: '14px' }} />
          </header>
        )}

        {vis.projects && (
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '12px' }}>
            {projects.map((pr, idx) => (
              <div key={idx} className="pfv-t30-crosshair-card">
                <div style={{ fontSize: '0.7rem', color: 'var(--t30-primary)' }}>SPEC // 0{idx + 1}</div>
                <strong>{pr.name}</strong>
                <p style={{ margin: '6px 0', fontSize: '0.8rem', color: 'var(--t30-muted)' }}>{pr.description}</p>
                <div style={{ fontSize: '0.74rem', color: 'var(--t30-secondary)' }}>{pr.technologies}</div>
                {!isThumbnail && (
                  <div className="pfv-t30-links-row">
                    {pr.githubUrl && <a href={pr.githubUrl} target="_blank" rel="noreferrer"><GitBranch size={12} /> Repo</a>}
                    {pr.liveDemoUrl && <a href={pr.liveDemoUrl} target="_blank" rel="noreferrer"><ExternalLink size={12} /> Deploy</a>}
                  </div>
                )}
              </div>
            ))}
          </section>
        )}

        {vis.skills && skillGroups.length > 0 && (
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '10px' }}>
            {skillGroups.slice(0, 4).map((g) => (
              <div key={g.key} className="pfv-t30-crosshair-card">
                <div style={{ fontSize: '0.74rem', color: 'var(--t30-primary)', fontWeight: 700 }}>{g.label}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--t30-muted)', marginTop: '4px' }}>{g.items.join(' • ')}</div>
              </div>
            ))}
          </section>
        )}

        {(vis.experience || vis.education || vis.certifications) && (
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px' }}>
            {vis.experience && experience.map((ex, i) => (
              <div key={i} className="pfv-t30-crosshair-card" style={{ fontSize: '0.8rem' }}>
                <Briefcase size={12} style={{ color: 'var(--t30-primary)' }} /> <strong>{ex.jobTitle}</strong> — {ex.companyName}
              </div>
            ))}
            {vis.education && education.map((ed, i) => (
              <div key={`ed-${i}`} className="pfv-t30-crosshair-card" style={{ fontSize: '0.8rem' }}>
                <Award size={12} style={{ color: 'var(--t30-primary)' }} /> <strong>{ed.degreeBranch}</strong> • {ed.collegeName}
              </div>
            ))}
            {vis.certifications && certifications.map((c, i) => (
              <div key={`cert-${i}`} className="pfv-t30-crosshair-card" style={{ fontSize: '0.8rem' }}>
                <Award size={12} style={{ color: 'var(--t30-secondary)' }} /> <strong>{c.title}</strong> ({c.issuer})
              </div>
            ))}
          </section>
        )}

        {vis.contact && !isThumbnail && (
          <footer className="pfv-t30-crosshair-card" style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', fontSize: '0.8rem' }}>
            {personal.email && <span><Mail size={12} /> {personal.email}</span>}
            {personal.location && <span><MapPin size={12} /> {personal.location}</span>}
            {personal.linkedinUrl && <a href={personal.linkedinUrl} target="_blank" rel="noreferrer"><Link2 size={12} /> LinkedIn</a>}
          </footer>
        )}
      </div>
    </div>
  );
}

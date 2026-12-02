import { DEFAULT_SECTION_VISIBILITY, getTemplateById } from './portfolioTemplatesConfig.js';

function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const SKILL_GROUPS_META = [
  { key: 'programmingLanguages', label: 'Programming Languages' },
  { key: 'frontendTechnologies', label: 'Frontend Technologies' },
  { key: 'backendTechnologies', label: 'Backend Technologies' },
  { key: 'databases', label: 'Databases' },
  { key: 'toolsAndTechnologies', label: 'Tools & Technologies' },
  { key: 'softSkills', label: 'Soft Skills' }
];

const PALETTE_LISTENER_SCRIPT = `
<style id="palette-override"></style>
<script>
(function() {
  window.addEventListener('message', function(e) {
    if (!e || !e.data) return;
    if ((e.data.type === 'SET_PALETTE' || e.data.type === 'CAREERCRAFT_SET_PALETTE') && e.data.vars) {
      var vars = e.data.vars;
      var css = ':root{' + Object.keys(vars).map(function(k) {
        return k + ':' + vars[k];
      }).join(';') + ';--t30-primary:' + (vars['--primary'] || '') + ';}';
      var el = document.getElementById('palette-override');
      if (el) el.textContent = css;
    }
  });
})();
</script>
`;

/**
 * Generates genuinely distinct, self-contained HTML matching each template's
 * navigation style, hero layout, projects structure, skills layout, and motion/interactivity.
 */
export function generateStandaloneHtmlForTemplate(portfolio) {
  const p = portfolio?.personal || {};
  const tmpl = getTemplateById(portfolio?.templateId);
  const custom = portfolio?.customization || {};
  const vis = { ...DEFAULT_SECTION_VISIBILITY, ...(custom.sectionVisibility || {}) };

  const primary = custom.primaryColor || tmpl.primaryColor;
  const secondary = custom.secondaryColor || tmpl.secondaryColor;
  const fontFamily = custom.fontStyle || tmpl.fontFamily;

  const bgChoice = custom.backgroundStyle || 'template-default';
  let pageBg = tmpl.pageBg;
  let cardBg = tmpl.cardBg;
  let textPrimary = tmpl.textColor;
  let textSecondary = tmpl.mutedColor;
  let borderCol = tmpl.borderColor;
  let heroBg = tmpl.heroBg;
  let heroText = tmpl.heroText;

  if (bgChoice === 'clean-light') {
    pageBg = '#ffffff'; cardBg = '#f8fafc'; textPrimary = '#0f172a'; textSecondary = '#475569'; borderCol = '#e2e8f0'; heroBg = '#f8fafc'; heroText = '#0f172a';
  } else if (bgChoice === 'soft-tint') {
    pageBg = '#f1f5f9'; cardBg = '#ffffff'; textPrimary = '#0f172a'; textSecondary = '#475569'; borderCol = '#cbd5e1'; heroBg = '#e2e8f0'; heroText = '#0f172a';
  } else if (bgChoice === 'deep-dark') {
    pageBg = '#070b14'; cardBg = '#111827'; textPrimary = '#f8fafc'; textSecondary = '#94a3b8'; borderCol = 'rgba(255,255,255,0.14)';
    heroBg = `linear-gradient(135deg, #070b14 0%, ${primary}44 100%)`; heroText = '#ffffff';
  } else if (bgChoice === 'gradient-mesh') {
    pageBg = `linear-gradient(135deg, #0f172a 0%, ${primary}33 55%, ${secondary}33 100%)`;
    cardBg = 'rgba(15, 23, 42, 0.84)'; textPrimary = '#f8fafc'; textSecondary = '#cbd5e1'; borderCol = 'rgba(255,255,255,0.18)';
    heroBg = `linear-gradient(135deg, ${primary} 0%, ${secondary} 100%)`; heroText = '#ffffff';
  }

  const fullName = p.fullName || 'Your Name';
  const title = p.professionalTitle || 'Portfolio';
  const initial = fullName.charAt(0).toUpperCase();

  const skillGroups = SKILL_GROUPS_META
    .map((g) => ({ label: g.label, list: Array.isArray(portfolio?.skills?.[g.key]) ? portfolio.skills[g.key] : [] }))
    .filter((g) => g.list.length > 0);
  const flatSkills = skillGroups.flatMap((g) => g.list);

  const projects = (portfolio?.projects || []).filter((pr) => pr.name || pr.description);
  const education = (portfolio?.education || []).filter((ed) => ed.collegeName || ed.degreeBranch);
  const experience = (portfolio?.experience || []).filter((ex) => ex.companyName || ex.jobTitle);
  const certs = (portfolio?.certifications || []).filter((c) => c.title || c.issuer);

  const isSidebar = tmpl.layoutStyle === 'sidebar-fixed' || tmpl.layoutStyle === 'split-38-62';
  const isCenteredHero = tmpl.heroStyle === 'centered-classic' || tmpl.heroStyle === 'portrait-spotlight' || tmpl.heroStyle === 'kinetic-gradient-type' || tmpl.heroStyle === 'aurora-medallion';
  const isHorizontalTrack = tmpl.projectsStyle === 'horizontal-track' || tmpl.projectsStyle === 'kinetic-horizontal-reel';
  const isTimeline = tmpl.layoutStyle === 'timeline-central';
  const isCV = tmpl.layoutStyle === 'cv-sheet';
  const isHUD = tmpl.id === 'neon-developer';
  const is3D = tmpl.id === '3d-interactive';
  const isBrutal = tmpl.id === 'creative-studio';
  const isEditorial = tmpl.id === 'elegant-editorial' || tmpl.id === 'luxury-dark';

  const avatarHtml = p.profilePhoto
    ? `<img src="${esc(p.profilePhoto)}" alt="${esc(fullName)}" class="avatar" />`
    : `<div class="avatar avatar-fallback">${esc(initial)}</div>`;

  const navHtml = tmpl.id === 'tech-portfolio'
    ? `<nav class="ide-bar"><span class="tab active">portfolio.tsx</span><span class="tab">projects.ts</span><span class="tab">stack.json</span><span class="tab">career.log</span></nav>`
    : tmpl.id === 'elegant-editorial'
      ? `<nav class="masthead"><span>ISSUE NO. 01</span><strong>${esc(fullName)}</strong><span>${esc(tmpl.name)}</span></nav>`
      : tmpl.id === 'neon-developer'
        ? `<nav class="top-nav"><strong>[ SYS.${esc(fullName.toUpperCase())} ]</strong><div class="links">${vis.about ? '<a href="#about">[ ABOUT ]</a>' : ''}${vis.projects ? '<a href="#projects">[ MODULES ]</a>' : ''}${vis.skills ? '<a href="#skills">[ STACK ]</a>' : ''}${vis.contact ? '<a href="#contact">[ UPLINK ]</a>' : ''}</div></nav>`
        : `<nav class="top-nav"><strong class="brand">${esc(fullName)}</strong><div class="links">${vis.home ? '<a href="#home">Home</a>' : ''}${vis.about ? '<a href="#about">About</a>' : ''}${vis.skills ? '<a href="#skills">Skills</a>' : ''}${vis.projects ? '<a href="#projects">Projects</a>' : ''}${vis.experience ? '<a href="#career">Experience</a>' : ''}${vis.contact ? '<a href="#contact">Contact</a>' : ''}</div></nav>`;

  const skillsHtml = tmpl.id === 'basic-developer'
    ? `<pre class="code-block">const stack = {\n${skillGroups.map((g) => `  "${esc(g.label)}": [${g.list.map((s) => `"${esc(s)}"`).join(', ')}]`).join(',\n')}\n};</pre>`
    : `<div class="skills-wrap">${skillGroups.map((g) => `<div class="skill-box"><h4>${esc(g.label)}</h4><div class="tags">${g.list.map((s) => `<span class="tag">${esc(s)}</span>`).join('')}</div></div>`).join('')}</div>`;

  const projectsHtml = projects.map((pr, idx) => `
    <article class="proj-card ${is3D ? 'card-3d' : ''} ${isBrutal ? 'brutal' : ''} ${isHUD ? 'hud' : ''}">
      ${pr.image ? `<img src="${esc(pr.image)}" alt="${esc(pr.name)}" class="proj-img" />` : ''}
      <div class="proj-index">${isEditorial ? `PLATE 0${idx + 1}` : `#0${idx + 1}`}</div>
      <h3>${esc(pr.name)}</h3>
      ${pr.technologies ? `<div class="meta">${esc(pr.technologies)}</div>` : ''}
      <p>${esc(pr.description)}</p>
      <div class="links">
        ${pr.githubUrl ? `<a href="${esc(pr.githubUrl)}" target="_blank" rel="noreferrer">GitHub Repo</a>` : ''}
        ${pr.liveDemoUrl ? `<a href="${esc(pr.liveDemoUrl)}" target="_blank" rel="noreferrer">Live Demo</a>` : ''}
      </div>
    </article>`).join('');

  const timelineItems = isTimeline
    ? [
        ...experience.map((ex) => ({ kind: 'Experience', title: `${ex.jobTitle} — ${ex.companyName}`, meta: ex.duration, desc: ex.responsibilities })),
        ...education.map((ed) => ({ kind: 'Education', title: ed.degreeBranch, meta: `${ed.collegeName} ${ed.graduationYear}`, desc: ed.additionalEducation })),
        ...projects.map((pr) => ({ kind: 'Project', title: pr.name, meta: pr.technologies, desc: pr.description }))
      ]
    : [];

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(fullName)} — ${esc(tmpl.name)}</title>
  <style>
    :root { --primary: ${primary}; --secondary: ${secondary}; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: ${fontFamily};
      background: ${pageBg};
      color: ${textPrimary};
      line-height: 1.6;
      ${isHUD ? 'background-image: linear-gradient(rgba(0,245,212,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,212,0.05) 1px, transparent 1px); background-size: 28px 28px;' : ''}
    }
    a { color: var(--primary); text-decoration: none; font-weight: 600; }
    .top-nav, .ide-bar, .masthead {
      position: sticky; top: 0; z-index: 30;
      background: ${cardBg}; border-bottom: 1px solid ${borderCol};
      padding: 13px 26px; display: flex; justify-content: space-between; align-items: center; gap: 14px; flex-wrap: wrap;
      backdrop-filter: blur(14px);
    }
    .masthead { text-transform: uppercase; letter-spacing: 0.14em; font-size: 0.78rem; border-top: 2px solid var(--primary); }
    .ide-bar { justify-content: flex-start; gap: 6px; padding: 0 20px; }
    .ide-bar .tab { padding: 10px 14px; font-size: 0.8rem; border-top: 2px solid transparent; }
    .ide-bar .tab.active { border-top-color: var(--primary); color: var(--primary); font-weight: 700; }
    .links { display: flex; gap: 14px; flex-wrap: wrap; font-size: 0.88rem; }
    .shell {
      max-width: ${isCV ? '840px' : '1060px'};
      margin: 0 auto;
      padding: 28px 22px 64px;
      ${isSidebar ? 'display: grid; grid-template-columns: 290px minmax(0,1fr); gap: 24px; align-items: start;' : 'display: flex; flex-direction: column; gap: 24px;'}
      ${isCV ? `background: ${cardBg}; margin-top: 24px; border: 1px solid ${borderCol}; box-shadow: 0 12px 30px rgba(0,0,0,0.08);` : ''}
    }
    .sidebar-rail {
      background: ${heroBg}; color: ${heroText}; border-radius: 18px; padding: 26px 20px; border: 1px solid ${borderCol};
      display: flex; flex-direction: column; gap: 14px; position: sticky; top: 76px;
    }
    .hero-box {
      background: ${heroBg}; color: ${heroText};
      border: 1px solid ${borderCol};
      border-radius: ${isCV ? '0' : '18px'};
      padding: ${isCV ? '18px 0' : '32px 28px'};
      ${isCV ? `border: none; border-bottom: 2px solid var(--primary);` : ''}
      display: flex; flex-direction: ${isCenteredHero ? 'column' : 'row'}; align-items: center;
      justify-content: ${isCenteredHero ? 'center' : 'space-between'}; text-align: ${isCenteredHero ? 'center' : 'left'};
      gap: 20px; flex-wrap: wrap;
      ${tmpl.glass ? 'backdrop-filter: blur(18px);' : ''}
    }
    .avatar { width: 96px; height: 96px; border-radius: ${tmpl.id === 'clean-professional' || tmpl.id === 'minimal-classic' ? '12px' : '50%'}; object-fit: cover; border: 3px solid var(--primary); flex-shrink: 0; }
    .avatar-fallback { display: flex; align-items: center; justify-content: center; background: var(--primary); color: #fff; font-size: 2rem; font-weight: 800; }
    h1 { font-size: clamp(1.8rem, 3.6vw, 2.75rem); line-height: 1.15; }
    .subtitle { font-size: 1.05rem; font-weight: 600; opacity: 0.9; margin-top: 4px; color: var(--secondary); }
    .card, .proj-card, .skill-box {
      background: ${cardBg}; border: 1px solid ${borderCol}; border-radius: ${isBrutal ? '0' : '14px'}; padding: 20px;
      ${tmpl.glass ? 'backdrop-filter: blur(14px);' : ''}
      transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
    }
    .brutal { border: 2px solid var(--primary); box-shadow: 6px 6px 0 var(--primary); }
    .hud { clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px)); }
    .card-3d:hover { transform: translateY(-6px) rotateX(3deg); box-shadow: 0 14px 0 var(--primary); }
    .proj-grid {
      ${isHorizontalTrack ? 'display: flex; gap: 16px; overflow-x: auto; padding-bottom: 10px;' : 'display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px;'}
    }
    ${isHorizontalTrack ? '.proj-card { min-width: 280px; flex: 1 0 280px; }' : ''}
    .proj-index { font-size: 0.72rem; font-weight: 800; color: var(--primary); letter-spacing: 0.1em; margin-bottom: 4px; }
    .proj-img { width: 100%; max-height: 190px; object-fit: cover; border-radius: 8px; margin-bottom: 10px; }
    .meta { font-size: 0.82rem; font-weight: 600; color: var(--secondary); margin: 4px 0; }
    p { color: ${textSecondary}; font-size: 0.92rem; margin-top: 6px; }
    .skills-wrap { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 14px; }
    .tags { display: flex; flex-wrap: wrap; gap: 7px; margin-top: 8px; }
    .tag { padding: 4px 11px; border-radius: 999px; border: 1px solid var(--primary); color: var(--primary); font-size: 0.78rem; font-weight: 700; }
    .code-block { background: #0f172a; color: #e2e8f0; border-radius: 10px; padding: 16px; overflow-x: auto; font-size: 0.84rem; }
    .timeline { position: relative; padding-left: 28px; display: flex; flex-direction: column; gap: 14px; }
    .timeline::before { content: ''; position: absolute; left: 9px; top: 4px; bottom: 4px; width: 2px; background: var(--primary); }
    .tl-node { position: relative; }
    .tl-node::before { content: ''; position: absolute; left: -24px; top: 18px; width: 11px; height: 11px; border-radius: 50%; background: var(--primary); border: 2px solid #fff; }
    h2 { font-size: 1.25rem; margin-bottom: 12px; border-left: 4px solid var(--primary); padding-left: 12px; }
    @media (max-width: 820px) { .shell { display: flex; flex-direction: column; } .sidebar-rail { position: static; width: 100%; } }
    @media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } }
  </style>
  ${PALETTE_LISTENER_SCRIPT}
</head>
<body>
  ${isSidebar ? '' : navHtml}
  <main class="shell">
    ${isSidebar && vis.home ? `
      <aside class="sidebar-rail">
        ${avatarHtml}
        <h1>${esc(fullName)}</h1>
        <div class="subtitle" style="color:inherit;">${esc(title)}</div>
        ${p.location ? `<div>📍 ${esc(p.location)}</div>` : ''}
        ${p.email ? `<div>✉️ ${esc(p.email)}</div>` : ''}
        <div class="links">
          ${p.githubUrl ? `<a href="${esc(p.githubUrl)}" target="_blank" style="color:inherit;">GitHub</a>` : ''}
          ${p.linkedinUrl ? `<a href="${esc(p.linkedinUrl)}" target="_blank" style="color:inherit;">LinkedIn</a>` : ''}
        </div>
      </aside>` : ''}

    <div style="display:flex; flex-direction:column; gap:24px;">
      ${!isSidebar && vis.home ? `
        <header id="home" class="hero-box">
          <div>
            <h1>${esc(fullName)}</h1>
            <div class="subtitle">${esc(title)}</div>
            ${p.summaryTagline ? `<p style="color:inherit;opacity:0.9;">${esc(p.summaryTagline)}</p>` : ''}
          </div>
          ${avatarHtml}
        </header>` : ''}

      ${vis.about ? `<section id="about"><h2>About Me</h2><div class="card"><p>${esc(p.aboutMe || '')}</p></div></section>` : ''}

      ${isTimeline ? `
        <section id="career">
          <h2>Timeline & Milestones</h2>
          <div class="timeline">
            ${timelineItems.map((it) => `<div class="card tl-node"><div class="proj-index">${esc(it.kind)} ${it.meta ? `• ${esc(it.meta)}` : ''}</div><strong>${esc(it.title)}</strong>${it.desc ? `<p>${esc(it.desc)}</p>` : ''}</div>`).join('')}
          </div>
        </section>` : `
        ${vis.projects ? `<section id="projects"><h2>Projects</h2><div class="proj-grid">${projectsHtml || `<div class="card"><p>No projects added yet.</p></div>`}</div></section>` : ''}
        ${vis.experience && experience.length ? `<section id="career"><h2>Experience</h2><div class="proj-grid">${experience.map((ex) => `<div class="card"><h3>${esc(ex.jobTitle)} — ${esc(ex.companyName)}</h3><div class="meta">${esc(ex.duration)}</div><p>${esc(ex.responsibilities)}</p></div>`).join('')}</div></section>` : ''}
        ${vis.education && education.length ? `<section id="education"><h2>Education</h2><div class="proj-grid">${education.map((ed) => `<div class="card"><h3>${esc(ed.degreeBranch)}</h3><div class="meta">${esc(ed.collegeName)} ${ed.graduationYear ? `• ${esc(ed.graduationYear)}` : ''} ${ed.cgpa ? `• CGPA ${esc(ed.cgpa)}` : ''}</div></div>`).join('')}</div></section>` : ''}
      `}

      ${vis.skills ? `<section id="skills"><h2>Skills & Stack</h2>${flatSkills.length ? skillsHtml : '<div class="card"><p>No skills added yet.</p></div>'}</section>` : ''}

      ${vis.certifications && certs.length ? `<section id="certifications"><h2>Certifications</h2><div class="proj-grid">${certs.map((c) => `<div class="card"><h3>${esc(c.title)}</h3><div class="meta">${esc(c.issuer)} ${c.year ? `• ${esc(c.year)}` : ''}</div></div>`).join('')}</div></section>` : ''}

      ${vis.contact ? `
        <footer id="contact">
          <h2>Contact & Social</h2>
          <div class="card" style="display:flex; flex-wrap:wrap; gap:14px 24px;">
            ${p.email ? `<span><strong>Email:</strong> ${esc(p.email)}</span>` : ''}
            ${p.phone ? `<span><strong>Phone:</strong> ${esc(p.phone)}</span>` : ''}
            ${p.location ? `<span><strong>Location:</strong> ${esc(p.location)}</span>` : ''}
            ${p.githubUrl ? `<a href="${esc(p.githubUrl)}" target="_blank" rel="noreferrer">GitHub</a>` : ''}
            ${p.linkedinUrl ? `<a href="${esc(p.linkedinUrl)}" target="_blank" rel="noreferrer">LinkedIn</a>` : ''}
            ${p.websiteUrl ? `<a href="${esc(p.websiteUrl)}" target="_blank" rel="noreferrer">Website</a>` : ''}
          </div>
        </footer>` : ''}
    </div>
  </main>
</body>
</html>`;
}

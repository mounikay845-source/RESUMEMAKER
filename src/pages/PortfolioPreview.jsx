import React, { useEffect, useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft, Download, RefreshCw, Maximize2, Sparkles,
  Globe, Copy, Check, X, ExternalLink, Key, Loader, Link2,
  Upload, Zap, Palette, ChevronDown, ChevronUp
} from 'lucide-react';
import './PortfolioPreviewPage.css';

/* ── Color Palettes ── */
const PALETTES = [
  {
    id: 'ocean-blue',
    name: 'Ocean Blue',
    preview: ['#2563eb', '#0ea5e9', '#dbeafe'],
    vars: {
      '--primary': '#2563eb', '--primary-light': '#dbeafe', '--primary-dark': '#1d4ed8',
      '--accent': '#0ea5e9', '--glow': 'rgba(37,99,235,0.35)',
      '--gold': '#2563eb', '--gold2': '#60a5fa',
      '--purple': '#3b82f6', '--blue': '#0ea5e9',
      '--grad': 'linear-gradient(135deg,#2563eb,#0ea5e9)',
      '--border2': 'rgba(37,99,235,0.25)',
    }
  },
  {
    id: 'violet-dream',
    name: 'Violet Dream',
    preview: ['#7c3aed', '#a855f7', '#ede9fe'],
    vars: {
      '--primary': '#7c3aed', '--primary-light': '#ede9fe', '--primary-dark': '#6d28d9',
      '--accent': '#a855f7', '--glow': 'rgba(124,58,237,0.35)',
      '--gold': '#7c3aed', '--gold2': '#c4b5fd',
      '--purple': '#7c3aed', '--blue': '#a855f7',
      '--grad': 'linear-gradient(135deg,#7c3aed,#a855f7)',
      '--border2': 'rgba(124,58,237,0.25)',
    }
  },
  {
    id: 'emerald',
    name: 'Emerald',
    preview: ['#059669', '#10b981', '#d1fae5'],
    vars: {
      '--primary': '#059669', '--primary-light': '#d1fae5', '--primary-dark': '#047857',
      '--accent': '#10b981', '--glow': 'rgba(5,150,105,0.35)',
      '--gold': '#059669', '--gold2': '#6ee7b7',
      '--purple': '#10b981', '--blue': '#34d399',
      '--grad': 'linear-gradient(135deg,#059669,#10b981)',
      '--border2': 'rgba(5,150,105,0.25)',
    }
  },
  {
    id: 'sunset-orange',
    name: 'Sunset',
    preview: ['#ea580c', '#f97316', '#ffedd5'],
    vars: {
      '--primary': '#ea580c', '--primary-light': '#ffedd5', '--primary-dark': '#c2410c',
      '--accent': '#f97316', '--glow': 'rgba(234,88,12,0.35)',
      '--gold': '#ea580c', '--gold2': '#fdba74',
      '--purple': '#f97316', '--blue': '#fb923c',
      '--grad': 'linear-gradient(135deg,#ea580c,#f97316)',
      '--border2': 'rgba(234,88,12,0.25)',
    }
  },
  {
    id: 'rose-pink',
    name: 'Rose Pink',
    preview: ['#e11d48', '#f43f5e', '#ffe4e6'],
    vars: {
      '--primary': '#e11d48', '--primary-light': '#ffe4e6', '--primary-dark': '#be123c',
      '--accent': '#f43f5e', '--glow': 'rgba(225,29,72,0.35)',
      '--gold': '#e11d48', '--gold2': '#fda4af',
      '--purple': '#f43f5e', '--blue': '#fb7185',
      '--grad': 'linear-gradient(135deg,#e11d48,#f43f5e)',
      '--border2': 'rgba(225,29,72,0.25)',
    }
  },
  {
    id: 'gold-luxury',
    name: 'Gold Luxury',
    preview: ['#d97706', '#f59e0b', '#fef3c7'],
    vars: {
      '--primary': '#d97706', '--primary-light': '#fef3c7', '--primary-dark': '#b45309',
      '--accent': '#f59e0b', '--glow': 'rgba(217,119,6,0.35)',
      '--gold': '#d97706', '--gold2': '#fbbf24',
      '--purple': '#f59e0b', '--blue': '#fcd34d',
      '--grad': 'linear-gradient(135deg,#d97706,#f59e0b)',
      '--border2': 'rgba(217,119,6,0.25)',
    }
  },
  {
    id: 'cyber-cyan',
    name: 'Cyber Cyan',
    preview: ['#0891b2', '#06b6d4', '#cffafe'],
    vars: {
      '--primary': '#0891b2', '--primary-light': '#cffafe', '--primary-dark': '#0e7490',
      '--accent': '#06b6d4', '--glow': 'rgba(8,145,178,0.35)',
      '--gold': '#0891b2', '--gold2': '#67e8f9',
      '--purple': '#06b6d4', '--blue': '#22d3ee',
      '--grad': 'linear-gradient(135deg,#0891b2,#06b6d4)',
      '--border2': 'rgba(8,145,178,0.25)',
    }
  },
  {
    id: 'neon-lime',
    name: 'Neon Lime',
    preview: ['#65a30d', '#84cc16', '#ecfccb'],
    vars: {
      '--primary': '#65a30d', '--primary-light': '#ecfccb', '--primary-dark': '#4d7c0f',
      '--accent': '#84cc16', '--glow': 'rgba(101,163,13,0.35)',
      '--gold': '#65a30d', '--gold2': '#bef264',
      '--purple': '#84cc16', '--blue': '#a3e635',
      '--grad': 'linear-gradient(135deg,#65a30d,#84cc16)',
      '--border2': 'rgba(101,163,13,0.25)',
    }
  },
  {
    id: 'deep-indigo',
    name: 'Deep Indigo',
    preview: ['#4338ca', '#6366f1', '#e0e7ff'],
    vars: {
      '--primary': '#4338ca', '--primary-light': '#e0e7ff', '--primary-dark': '#3730a3',
      '--accent': '#6366f1', '--glow': 'rgba(67,56,202,0.35)',
      '--gold': '#4338ca', '--gold2': '#a5b4fc',
      '--purple': '#6366f1', '--blue': '#818cf8',
      '--grad': 'linear-gradient(135deg,#4338ca,#6366f1)',
      '--border2': 'rgba(67,56,202,0.25)',
    }
  },
  {
    id: 'coral-reef',
    name: 'Coral Reef',
    preview: ['#dc2626', '#f87171', '#fee2e2'],
    vars: {
      '--primary': '#dc2626', '--primary-light': '#fee2e2', '--primary-dark': '#b91c1c',
      '--accent': '#f87171', '--glow': 'rgba(220,38,38,0.35)',
      '--gold': '#dc2626', '--gold2': '#fca5a5',
      '--purple': '#ef4444', '--blue': '#f87171',
      '--grad': 'linear-gradient(135deg,#dc2626,#f87171)',
      '--border2': 'rgba(220,38,38,0.25)',
    }
  },
  {
    id: 'teal-mint',
    name: 'Teal Mint',
    preview: ['#0f766e', '#14b8a6', '#ccfbf1'],
    vars: {
      '--primary': '#0f766e', '--primary-light': '#ccfbf1', '--primary-dark': '#115e59',
      '--accent': '#14b8a6', '--glow': 'rgba(15,118,110,0.35)',
      '--gold': '#0f766e', '--gold2': '#5eead4',
      '--purple': '#14b8a6', '--blue': '#2dd4bf',
      '--grad': 'linear-gradient(135deg,#0f766e,#14b8a6)',
      '--border2': 'rgba(15,118,110,0.25)',
    }
  },
  {
    id: 'midnight-purple',
    name: 'Midnight',
    preview: ['#581c87', '#9333ea', '#f3e8ff'],
    vars: {
      '--primary': '#9333ea', '--primary-light': '#f3e8ff', '--primary-dark': '#7e22ce',
      '--accent': '#a855f7', '--glow': 'rgba(147,51,234,0.4)',
      '--gold': '#9333ea', '--gold2': '#d8b4fe',
      '--purple': '#9333ea', '--blue': '#c084fc',
      '--grad': 'linear-gradient(135deg,#9333ea,#a855f7)',
      '--border2': 'rgba(147,51,234,0.3)',
    }
  },
];

/* ── GitHub Gist publish helper ── */
async function publishToGist(html, name, token) {
  const fileName = `${(name || 'My_Portfolio').replace(/\s+/g, '_')}_Portfolio.html`;
  const res = await fetch('https://api.github.com/gists', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Accept': 'application/vnd.github+json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      description: `${name || 'My'} — AI Portfolio (built with CareerCraft)`,
      public: true,
      files: { [fileName]: { content: html } },
    }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || `GitHub API error ${res.status}`);
  }
  const data = await res.json();
  const publicUrl = `https://gist.githack.com/${data.owner.login}/${data.id}/raw/${fileName}`;
  return { publicUrl, gistUrl: data.html_url };
}

export default function PortfolioPreview() {
  const navigate = useNavigate();
  const iframeRef = useRef(null);

  const [portfolioHTML, setPortfolioHTML]   = useState('');
  const [portfolioData, setPortfolioData]   = useState(null);
  const [activeMethod, setActiveMethod]     = useState('ai');

  /* ── Palette state ── */
  const [showPalette, setShowPalette]       = useState(false);
  const [activePalette, setActivePalette]   = useState(null); // null = original

  /* ── Publish modal state ── */
  const [showPublish, setShowPublish]     = useState(false);
  const [activeTab, setActiveTab]         = useState('easy');
  const [ghToken, setGhToken]             = useState(() => localStorage.getItem('gh_gist_token') || '');
  const [publishState, setPublishState]   = useState('idle');
  const [publishResult, setPublishResult] = useState(null);
  const [publishError, setPublishError]   = useState('');
  const [copied, setCopied]               = useState(false);

  useEffect(() => {
    const html   = sessionStorage.getItem('portfolioHTML')   || '';
    const data   = JSON.parse(sessionStorage.getItem('portfolioData')   || 'null');
    const method = sessionStorage.getItem('portfolioMethod') || 'ai';
    if (!html) { navigate('/portfolio'); return; }
    setPortfolioHTML(html);
    setPortfolioData(data);
    setActiveMethod(method);
  }, [navigate]);

  /* ── Send palette to iframe via postMessage ── */
  const applyPalette = useCallback((palette) => {
    if (!iframeRef.current) return;
    if (!palette) {
      // Reset — reload original HTML
      iframeRef.current.srcdoc = portfolioHTML;
      setActivePalette(null);
      return;
    }
    setActivePalette(palette.id);
    try {
      iframeRef.current.contentWindow?.postMessage(
        { type: 'SET_PALETTE', vars: palette.vars },
        '*'
      );
    } catch (_) {}
  }, [portfolioHTML]);

  /* When iframe reloads (src change), re-send active palette */
  const handleIframeLoad = useCallback(() => {
    if (!activePalette) return;
    const palette = PALETTES.find(p => p.id === activePalette);
    if (palette && iframeRef.current) {
      setTimeout(() => {
        iframeRef.current?.contentWindow?.postMessage(
          { type: 'SET_PALETTE', vars: palette.vars },
          '*'
        );
      }, 100);
    }
  }, [activePalette]);

  /* ── Build downloadable HTML with chosen palette baked in ── */
  const buildFinalHTML = useCallback(() => {
    if (!activePalette) return portfolioHTML;
    const palette = PALETTES.find(p => p.id === activePalette);
    if (!palette) return portfolioHTML;
    const vars = palette.vars;
    const css = ':root{' + Object.keys(vars).map(k => `${k}:${vars[k]}`).join(';') + '}';
    // Inject before </head>
    return portfolioHTML.replace('</head>', `<style>${css}</style></head>`);
  }, [portfolioHTML, activePalette]);

  const handleDownload = () => {
    const html = buildFinalHTML();
    if (!html) return;
    const blob = new Blob([html], { type: 'text/html' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = `${(portfolioData?.name || 'My').replace(/\s+/g, '_')}_Portfolio.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleNetlifyDrop = () => {
    handleDownload();
    setTimeout(() => window.open('https://app.netlify.com/drop', '_blank'), 600);
  };

  const handleOpenNewTab = () => {
    const html = buildFinalHTML();
    const blob = new Blob([html], { type: 'text/html' });
    window.open(URL.createObjectURL(blob), '_blank');
  };

  const handlePublish = async () => {
    if (!ghToken.trim()) { setPublishError('Please enter your GitHub token.'); return; }
    setPublishError('');
    setPublishState('loading');
    try {
      localStorage.setItem('gh_gist_token', ghToken.trim());
      const html = buildFinalHTML();
      const result = await publishToGist(html, portfolioData?.name, ghToken.trim());
      setPublishResult(result);
      setPublishState('done');
    } catch (err) {
      setPublishError(err.message || 'Failed to publish. Check your token and try again.');
      setPublishState('error');
    }
  };

  const handleCopyUrl = () => {
    if (!publishResult?.publicUrl) return;
    navigator.clipboard.writeText(publishResult.publicUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const resetPublish = () => {
    setPublishState('idle');
    setPublishResult(null);
    setPublishError('');
  };

  const openModal = () => { resetPublish(); setActiveTab('easy'); setShowPublish(true); };

  if (!portfolioHTML) return null;

  const currentPalette = PALETTES.find(p => p.id === activePalette);

  return (
    <div className="pfp-page">

      {/* ── Top Bar ── */}
      <div className="pfp-topbar">
        <button className="pfp-back-btn" onClick={() => navigate('/portfolio')}>
          <ArrowLeft size={16} /><span>Back</span>
        </button>

        <div className="pfp-topbar-center">
          <div className="pfp-ready-badge">
            <Sparkles size={14} /><span>Portfolio Ready!</span>
          </div>
          {portfolioData?.name && <span className="pfp-name">{portfolioData.name}</span>}
          <span className="pfp-method-badge">
            {activeMethod === 'resume' ? '📄 From Resume' : '🤖 AI Generated'}
          </span>
        </div>

        <div className="pfp-topbar-actions">
          {/* ── Palette Button ── */}
          <div className="pfp-palette-wrapper">
            <button
              className={`pfp-palette-btn${showPalette ? ' pfp-palette-btn-active' : ''}`}
              onClick={() => setShowPalette(v => !v)}
              title="Switch color palette"
            >
              <Palette size={14} />
              <span>Colors</span>
              {currentPalette && (
                <span className="pfp-palette-active-dot" style={{ background: currentPalette.preview[0] }} />
              )}
              {showPalette ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
            </button>

            {showPalette && (
              <div className="pfp-palette-panel">
                <div className="pfp-palette-panel-header">
                  <Palette size={14} />
                  <span>Choose Color Palette</span>
                </div>
                <div className="pfp-palette-grid">
                  {/* Reset / Original */}
                  <button
                    className={`pfp-swatch-card${!activePalette ? ' pfp-swatch-active' : ''}`}
                    onClick={() => applyPalette(null)}
                    title="Original"
                  >
                    <div className="pfp-swatch-preview pfp-swatch-original">
                      <span>Orig</span>
                    </div>
                    <span className="pfp-swatch-name">Original</span>
                    {!activePalette && <Check size={10} className="pfp-swatch-check" />}
                  </button>

                  {PALETTES.map(p => (
                    <button
                      key={p.id}
                      className={`pfp-swatch-card${activePalette === p.id ? ' pfp-swatch-active' : ''}`}
                      onClick={() => applyPalette(p)}
                      title={p.name}
                    >
                      <div
                        className="pfp-swatch-preview"
                        style={{
                          background: `linear-gradient(135deg, ${p.preview[0]} 0%, ${p.preview[1]} 60%, ${p.preview[2]} 100%)`
                        }}
                      />
                      <span className="pfp-swatch-name">{p.name}</span>
                      {activePalette === p.id && <Check size={10} className="pfp-swatch-check" />}
                    </button>
                  ))}
                </div>
                <p className="pfp-palette-hint">✨ Changes apply instantly — download bakes the color in!</p>
              </div>
            )}
          </div>

          <button className="pfp-chip-btn" onClick={handleOpenNewTab} title="Open in new tab">
            <Maximize2 size={14} /><span>New Tab</span>
          </button>
          <button className="pfp-chip-btn" onClick={() => navigate('/portfolio')} title="Regenerate">
            <RefreshCw size={14} /><span>Regenerate</span>
          </button>
          <button className="pfp-publish-btn" onClick={openModal}>
            <Globe size={15} /><span>Publish Online</span>
          </button>
          <button className="pfp-download-btn" onClick={handleDownload}>
            <Download size={15} /><span>Download HTML</span>
          </button>
        </div>
      </div>

      {/* ── Info Strip ── */}
      {portfolioData && (
        <div className="pfp-info-strip">
          {portfolioData.location && <span className="pfp-info-chip">📍 {portfolioData.location}</span>}
          {portfolioData.role     && <span className="pfp-info-chip">💼 {portfolioData.role}</span>}
          {portfolioData.skills?.length  > 0 && <span className="pfp-info-chip">🛠 {portfolioData.skills.length} Skills</span>}
          {portfolioData.projects?.length > 0 && <span className="pfp-info-chip">🚀 {portfolioData.projects.length} Projects</span>}
          {currentPalette && (
            <span className="pfp-info-chip pfp-palette-chip">
              <span className="pfp-chip-dot" style={{ background: currentPalette.preview[0] }} />
              {currentPalette.name}
            </span>
          )}
        </div>
      )}

      {/* ── Full Portfolio iframe ── */}
      <div className="pfp-iframe-wrap" onClick={() => showPalette && setShowPalette(false)}>
        <iframe
          ref={iframeRef}
          srcDoc={portfolioHTML}
          title="Portfolio Preview"
          className="pfp-iframe"
          sandbox="allow-same-origin allow-scripts"
          onLoad={handleIframeLoad}
        />
      </div>

      {/* ── Publish Modal ── */}
      {showPublish && (
        <div className="pfp-modal-overlay" onClick={() => setShowPublish(false)}>
          <div className="pfp-modal" onClick={e => e.stopPropagation()}>

            {/* Header */}
            <div className="pfp-modal-header">
              <div className="pfp-modal-title-row">
                <div className="pfp-modal-icon"><Globe size={20} /></div>
                <div>
                  <div className="pfp-modal-title">Publish Portfolio Online</div>
                  <div className="pfp-modal-sub">Get a free public link — share with anyone</div>
                </div>
              </div>
              <button className="pfp-modal-close" onClick={() => setShowPublish(false)}>
                <X size={18} />
              </button>
            </div>

            {/* Tabs */}
            <div className="pfp-tabs">
              <button
                className={`pfp-tab ${activeTab === 'easy' ? 'pfp-tab-active' : ''}`}
                onClick={() => setActiveTab('easy')}
              >
                <Zap size={14} /> Easy Way <span className="pfp-tab-badge">No account needed</span>
              </button>
              <button
                className={`pfp-tab ${activeTab === 'github' ? 'pfp-tab-active' : ''}`}
                onClick={() => setActiveTab('github')}
              >
                <Link2 size={14} /> Permanent Link <span className="pfp-tab-badge">Free GitHub account</span>
              </button>
            </div>

            {/* ── TAB 1: Easy Way (Netlify Drop) ── */}
            {activeTab === 'easy' && (
              <div className="pfp-tab-content">
                <div className="pfp-easy-hero">
                  <div className="pfp-easy-emoji">🚀</div>
                  <div className="pfp-easy-title">Netlify Drop — No sign up needed!</div>
                  <p className="pfp-easy-desc">
                    Netlify is a free website hosting service. Just drag and drop your portfolio file — it gives you a public link instantly.
                  </p>
                </div>

                <div className="pfp-steps-list">
                  <div className="pfp-step-row">
                    <span className="pfp-step-num">1</span>
                    <div>
                      <strong>Click the button below</strong>
                      <p>It will download your portfolio file and open Netlify Drop</p>
                    </div>
                  </div>
                  <div className="pfp-step-row">
                    <span className="pfp-step-num">2</span>
                    <div>
                      <strong>Drag your downloaded file onto the Netlify page</strong>
                      <p>Drop the <code>.html</code> file into the Netlify Drop zone</p>
                    </div>
                  </div>
                  <div className="pfp-step-row">
                    <span className="pfp-step-num">3</span>
                    <div>
                      <strong>Copy your free public link!</strong>
                      <p>You'll get a link like <code>random-name.netlify.app</code> — share it anywhere</p>
                    </div>
                  </div>
                </div>

                <button className="pfp-netlify-btn" onClick={handleNetlifyDrop}>
                  <Upload size={16} /> Download File &amp; Open Netlify Drop
                </button>

                <p className="pfp-easy-note">
                  💡 The link lasts forever on Netlify's free plan. No credit card, no account required.
                </p>
              </div>
            )}

            {/* ── TAB 2: GitHub Gist (Permanent Link) ── */}
            {activeTab === 'github' && publishState !== 'done' && (
              <div className="pfp-tab-content">
                <div className="pfp-what-is-github">
                  <div className="pfp-wig-icon">ℹ️</div>
                  <div>
                    <strong>What is a GitHub Token?</strong>
                    <p>GitHub is a free website for storing code. A "token" is like a one-time password that lets this app upload your portfolio to GitHub on your behalf — safely and securely. You never share your real password.</p>
                  </div>
                </div>

                <div className="pfp-steps-list">
                  <div className="pfp-step-row">
                    <span className="pfp-step-num">1</span>
                    <div>
                      <strong>Create a free GitHub account</strong>
                      <p>Go to <a href="https://github.com/signup" target="_blank" rel="noreferrer">github.com/signup</a> — it's free and takes 1 minute</p>
                    </div>
                  </div>
                  <div className="pfp-step-row">
                    <span className="pfp-step-num">2</span>
                    <div>
                      <strong>Click the button below to create a Token</strong>
                      <p>It opens GitHub with all the right settings. Just click <em>"Generate token"</em> and copy it.</p>
                    </div>
                  </div>
                  <div className="pfp-step-row">
                    <span className="pfp-step-num">3</span>
                    <div>
                      <strong>Paste the token here and click Publish</strong>
                      <p>We upload your portfolio and give you a permanent public link instantly</p>
                    </div>
                  </div>
                </div>

                <a
                  href="https://github.com/settings/tokens/new?scopes=gist&description=CareerCraft+Portfolio"
                  target="_blank"
                  rel="noreferrer"
                  className="pfp-github-link"
                >
                  <Key size={14} /> Step 2: Create GitHub Token <ExternalLink size={12} />
                </a>

                <div className="pfp-token-field">
                  <label className="pfp-token-label"><Key size={13} /> Paste your token here</label>
                  <input
                    type="password"
                    className="pfp-token-input"
                    placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
                    value={ghToken}
                    onChange={e => setGhToken(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handlePublish()}
                  />
                  <p className="pfp-token-hint">🔒 Stored only on your device. Never sent anywhere except GitHub.</p>
                </div>

                {publishError && <div className="pfp-modal-error">⚠ {publishError}</div>}

                <button
                  className="pfp-publish-action-btn"
                  onClick={handlePublish}
                  disabled={publishState === 'loading'}
                >
                  {publishState === 'loading'
                    ? <><Loader size={16} className="spin-icon" />Publishing…</>
                    : <><Globe size={16} /> Step 3: Publish &amp; Get My Link</>}
                </button>
              </div>
            )}

            {/* ── Success state (GitHub) ── */}
            {activeTab === 'github' && publishState === 'done' && (
              <div className="pfp-publish-success">
                <div className="pfp-success-icon">🎉</div>
                <div className="pfp-success-title">Your portfolio is live!</div>
                <p className="pfp-success-sub">Share this link with anyone — works on any device.</p>

                <div className="pfp-url-box">
                  <Link2 size={15} className="pfp-url-icon" />
                  <span className="pfp-url-text">{publishResult.publicUrl}</span>
                  <button className="pfp-copy-btn" onClick={handleCopyUrl}>
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                </div>

                <div className="pfp-success-actions">
                  <a href={publishResult.publicUrl} target="_blank" rel="noreferrer" className="pfp-open-live-btn">
                    <ExternalLink size={15} /> Open Live Portfolio
                  </a>
                  <a href={publishResult.gistUrl} target="_blank" rel="noreferrer" className="pfp-chip-btn">
                    View on GitHub
                  </a>
                </div>

                <button className="pfp-republish-btn" onClick={resetPublish}>
                  Publish again / use different token
                </button>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}

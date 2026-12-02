import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Header from '../components/Header';
import StyleCategoriesView from '../components/portfolio/StyleCategoriesView';
import TemplateGalleryView from '../components/portfolio/TemplateGalleryView';
import TemplateFullPreview from '../components/portfolio/TemplateFullPreview';
import PortfolioCreatorView from '../components/portfolio/PortfolioCreatorView';
import {
  Sparkles, Plus, Bot, Edit3, Trash2, Layout, Globe, Copy,
  Download, CheckCircle2, X, Clock, FolderOpen, ExternalLink, RefreshCw, Check
} from 'lucide-react';
import {
  PORTFOLIO_TEMPLATES,
  DEFAULT_SECTION_VISIBILITY,
  getTemplateById,
  saveTemplatePreference,
  createInitialPortfolio,
  calculatePortfolioCompletion,
  generatePortfolioUsingExistingAI,
  buildStandalonePortfolioHTML
} from '../components/portfolio/portfolioService';
import './PortfolioPage.css';

const SAVED_PORTFOLIOS_KEY = 'savedPortfoliosList';
const ACTIVE_PORTFOLIO_KEY = 'activePortfolioDraft';

export default function Portfolio() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const methodSectionRef = useRef(null);

  const [savedPortfolios, setSavedPortfolios] = useState(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(SAVED_PORTFOLIOS_KEY) || '[]');
      return Array.isArray(raw) ? raw : [];
    } catch {
      return [];
    }
  });

  const [portfolio, setPortfolio] = useState(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(ACTIVE_PORTFOLIO_KEY) || 'null');
      if (raw && raw.personal) return raw;
    } catch {
      // Fallback
    }
    return createInitialPortfolio(true);
  });

  const [aiRoleInput, setAiRoleInput] = useState('Full Stack Developer');
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [urlCopied, setUrlCopied] = useState(false);

  const activeView = searchParams.get('view') || 'home';
  const activeCategory = searchParams.get('category') || portfolio.templateCategory || 'simple';
  const activeTemplateParam = searchParams.get('template') || portfolio.templateId || 'simple-white';

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  // Auto-save active draft and sync into savedPortfolios
  useEffect(() => {
    try {
      localStorage.setItem(ACTIVE_PORTFOLIO_KEY, JSON.stringify(portfolio));
      setSavedPortfolios((prev) => {
        const idx = prev.findIndex((item) => item.id === portfolio.id);
        const nextList = idx >= 0
          ? prev.map((item, i) => (i === idx ? portfolio : item))
          : [portfolio, ...prev];
        localStorage.setItem(SAVED_PORTFOLIOS_KEY, JSON.stringify(nextList));
        return nextList;
      });
    } catch {
      // Ignore quota errors
    }
  }, [portfolio]);

  const completionPct = calculatePortfolioCompletion(portfolio);

  const recentlyEdited = [...savedPortfolios]
    .sort((a, b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0))
    .slice(0, 4);

  const touchPortfolio = (updater) => {
    setPortfolio((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      return { ...next, updatedAt: new Date().toISOString() };
    });
  };

  const navigateView = (params) => {
    setSearchParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /* ── 1. Dashboard Actions ── */
  const handleCreateNewPortfolio = () => {
    const fresh = createInitialPortfolio(true);
    fresh.id = `pf-${Date.now()}`;
    fresh.portfolioName = `Portfolio #${savedPortfolios.length + 1}`;
    fresh.isPublished = false;
    fresh.publishedUrl = '';
    fresh.publishedAt = '';
    setPortfolio(fresh);
    showToast('Created a new portfolio draft!');
    methodSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleLoadPortfolio = (item) => {
    setPortfolio(item);
    showToast(`Loaded "${item.portfolioName || item.personal?.fullName || 'Portfolio'}"`);
  };

  const handleDeleteSavedPortfolio = (id) => {
    const remaining = savedPortfolios.filter((item) => item.id !== id);
    setSavedPortfolios(remaining);
    localStorage.setItem(SAVED_PORTFOLIOS_KEY, JSON.stringify(remaining));
    if (portfolio.id === id) {
      if (remaining.length > 0) {
        setPortfolio(remaining[0]);
      } else {
        setPortfolio(createInitialPortfolio(true));
      }
    }
    showToast('Portfolio deleted.');
  };

  /* ── 2. Template Selection Navigation Handlers ── */
  const handleOpenStylesPage = () => {
    navigateView({ view: 'styles' });
  };

  const handleSelectCategory = (categoryId) => {
    navigateView({ view: 'gallery', category: categoryId });
  };

  const handlePreviewTemplate = (templateId) => {
    const tmpl = getTemplateById(templateId);
    navigateView({ view: 'preview', category: tmpl.category, template: tmpl.id });
  };

  const handleSelectTemplate = (templateId) => {
    const selected = getTemplateById(templateId);
    saveTemplatePreference(selected.id);
    touchPortfolio((prev) => ({
      ...prev,
      templateId: selected.id,
      templateCategory: selected.category,
      creationMethod: 'template',
      customization: {
        primaryColor: selected.primaryColor,
        secondaryColor: selected.secondaryColor,
        fontStyle: selected.fontFamily,
        backgroundStyle: 'template-default',
        sectionVisibility: {
          ...DEFAULT_SECTION_VISIBILITY,
          ...(prev.customization?.sectionVisibility || {})
        }
      }
    }));
    showToast(`Selected "${selected.name}" (${selected.category.toUpperCase()}) template!`);
    navigateView({ view: 'create', template: selected.id });
  };

  const syncSessionForPreview = (target = portfolio) => {
    const html = buildStandalonePortfolioHTML(target);
    const flatSkills = Object.values(target.skills || {}).flat();
    const previewData = {
      name: target.personal.fullName,
      role: target.personal.professionalTitle,
      tagline: target.personal.summaryTagline,
      about: target.personal.aboutMe,
      email: target.personal.email,
      phone: target.personal.phone,
      location: target.personal.location,
      github: target.personal.githubUrl,
      linkedin: target.personal.linkedinUrl,
      skills: flatSkills,
      projects: (target.projects || []).map((pr) => ({
        title: pr.name,
        tech: pr.technologies,
        desc: pr.description,
        link: pr.liveDemoUrl || pr.githubUrl || '#'
      })),
      experience: (target.experience || []).map((ex) => ({
        role: ex.jobTitle,
        company: ex.companyName,
        duration: ex.duration,
        desc: ex.responsibilities
      })),
      education: (target.education || []).map((ed) => ({
        degree: ed.degreeBranch,
        institution: ed.collegeName,
        year: ed.graduationYear
      }))
    };
    sessionStorage.setItem('portfolioHTML', html);
    sessionStorage.setItem('portfolioData', JSON.stringify(previewData));
    sessionStorage.setItem('portfolioMethod', target.creationMethod || 'template');
    return html;
  };

  const handleGenerateWithAI = async () => {
    setIsGeneratingAI(true);
    try {
      const updated = await generatePortfolioUsingExistingAI(portfolio, aiRoleInput);
      setPortfolio(updated);
      syncSessionForPreview(updated);
      navigate('/portfolio-preview');
    } catch {
      showToast('AI generation failed. Please try again.');
    } finally {
      setIsGeneratingAI(false);
    }
  };

  /* ── 3. Preview, Publish, Copy URL, Download, Unpublish ── */
  const handleOpenPreviewPage = () => {
    syncSessionForPreview();
    navigate('/portfolio-preview');
  };

  const handlePublishPortfolio = () => {
    const slug = (portfolio.personal.fullName || 'portfolio')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'my-portfolio';
    const publicUrl = `${window.location.origin}${window.location.pathname}#/portfolio-preview?public=${slug}-${portfolio.id.slice(-4)}`;
    syncSessionForPreview();
    touchPortfolio((prev) => ({
      ...prev,
      isPublished: true,
      publishedUrl: publicUrl,
      publishedAt: new Date().toISOString()
    }));
    showToast('Portfolio published successfully!');
  };

  const handleCopyPublicUrl = async () => {
    if (!portfolio.publishedUrl) {
      showToast('Publish your portfolio first to get a public URL.');
      return;
    }
    try {
      await navigator.clipboard.writeText(portfolio.publishedUrl);
      setUrlCopied(true);
      setTimeout(() => setUrlCopied(false), 2500);
      showToast('Public portfolio URL copied!');
    } catch {
      showToast('Unable to copy URL — copy it from the box below.');
    }
  };

  const handleDownloadPortfolio = () => {
    const html = buildStandalonePortfolioHTML(portfolio);
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(portfolio.personal.fullName || 'My').replace(/\s+/g, '_')}_Portfolio.html`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Portfolio HTML downloaded!');
  };

  const handleUnpublishPortfolio = () => {
    touchPortfolio((prev) => ({
      ...prev,
      isPublished: false,
      publishedUrl: '',
      publishedAt: ''
    }));
    showToast('Portfolio unpublished.');
  };

  const selectedTemplateObj = getTemplateById(portfolio.templateId);

  return (
    <main className="portfolio-portal-page">
      <Header />

      <div className="pfv-container">
        {activeView === 'styles' && (
          <StyleCategoriesView
            onSelectCategory={handleSelectCategory}
            onBackHome={() => navigateView({})}
          />
        )}

        {activeView === 'gallery' && (
          <TemplateGalleryView
            categoryId={activeCategory}
            selectedTemplateId={portfolio.templateId}
            onBackToCategories={() => navigateView({ view: 'styles' })}
            onPreviewTemplate={handlePreviewTemplate}
            onSelectTemplate={handleSelectTemplate}
          />
        )}

        {activeView === 'preview' && (
          <TemplateFullPreview
            templateId={activeTemplateParam}
            portfolioData={portfolio}
            customization={portfolio.customization}
            onBackToTemplates={() => navigateView({ view: 'gallery', category: getTemplateById(activeTemplateParam).category })}
            onSelectTemplate={handleSelectTemplate}
          />
        )}

        {activeView === 'create' && (
          <PortfolioCreatorView
            portfolio={portfolio}
            onUpdatePortfolio={touchPortfolio}
            onChangeTemplate={() => navigateView({ view: 'styles' })}
            onBackToGallery={() => navigateView({ view: 'gallery', category: selectedTemplateObj.category })}
            onGenerateFullPreview={handleOpenPreviewPage}
            onPublish={handlePublishPortfolio}
            onDownload={handleDownloadPortfolio}
            onShowToast={showToast}
          />
        )}

        {activeView !== 'styles' && activeView !== 'gallery' && activeView !== 'preview' && activeView !== 'create' && (
          <>
            {/* ============================================================
                1. PORTFOLIO DASHBOARD
                ============================================================ */}
            <section className="pfv-card glass-card glow-card-orange">
              <div className="pfv-card-header">
                <div className="pfv-title-group">
                  <span className="pfv-sec-num">1</span>
                  <div>
                    <h1 className="pfv-sec-heading">
                      <Sparkles size={20} className="orange-text" />
                      <span>Portfolio Builder</span>
                    </h1>
                    <p className="pfv-sec-sub">
                      Build, customize, preview, and publish your personal developer portfolio in minutes.
                    </p>
                  </div>
                </div>

                <button type="button" className="btn-orange-gradient pfv-btn-primary" onClick={handleCreateNewPortfolio}>
                  <Plus size={17} />
                  <span>Create New Portfolio</span>
                </button>
              </div>

              {/* Portfolio Completion Progress */}
              <div className="pfv-progress-box">
                <div className="pfv-progress-meta">
                  <span>Portfolio Completion Progress ({portfolio.portfolioName || 'Active Draft'})</span>
                  <span className="orange-text">{completionPct}% Complete</span>
                </div>
                <div className="pfv-progress-track">
                  <div className="pfv-progress-fill" style={{ width: `${completionPct}%` }} />
                </div>
              </div>

              {/* My Portfolios */}
              <div className="pfv-stack">
                <h3 className="pfv-subblock-title">
                  <FolderOpen size={17} className="orange-text" />
                  <span>My Portfolios ({savedPortfolios.length})</span>
                </h3>
                {savedPortfolios.map((item) => {
                  const isActive = item.id === portfolio.id;
                  return (
                    <div key={item.id} className={`pfv-saved-item ${isActive ? 'active' : ''}`}>
                      <div>
                        <div style={{ fontWeight: '700', fontSize: '0.94rem', color: 'var(--text-primary)' }}>
                          {item.portfolioName || item.personal?.fullName || 'Untitled Portfolio'}{' '}
                          {isActive && <span style={{ fontSize: '0.74rem', color: '#ff6b00', fontWeight: '800' }}>(Active)</span>}
                          {item.isPublished && <span style={{ fontSize: '0.74rem', color: '#10b981', fontWeight: '800', marginLeft: '6px' }}>• Published</span>}
                        </div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                          {item.personal?.professionalTitle || 'No title yet'} • Template: {PORTFOLIO_TEMPLATES.find((t) => t.id === item.templateId)?.name || item.templateId}
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        {!isActive && (
                          <button type="button" className="pfv-btn-secondary" onClick={() => handleLoadPortfolio(item)}>
                            <Edit3 size={14} /> Open
                          </button>
                        )}
                        <button
                          type="button"
                          className="pfv-btn-secondary"
                          onClick={() => {
                            handleLoadPortfolio(item);
                            navigateView({ view: 'create', template: item.templateId || 'simple-white' });
                          }}
                        >
                          <Edit3 size={14} /> Customize
                        </button>
                        {savedPortfolios.length > 1 && (
                          <button type="button" className="pfv-btn-danger" onClick={() => handleDeleteSavedPortfolio(item.id)}>
                            <Trash2 size={14} /> Delete
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Recently Edited Portfolios */}
              <div className="pfv-stack">
                <h3 className="pfv-subblock-title">
                  <Clock size={17} className="orange-text" />
                  <span>Recently Edited Portfolios</span>
                </h3>
                {recentlyEdited.map((item) => (
                  <div key={`recent-${item.id}`} className="pfv-saved-item">
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                        {item.portfolioName || item.personal?.fullName || 'Untitled Portfolio'}
                      </div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                        Last edited: {item.updatedAt ? new Date(item.updatedAt).toLocaleString() : 'Just now'} • {calculatePortfolioCompletion(item)}% complete
                      </div>
                    </div>
                    <button
                      type="button"
                      className="pfv-btn-secondary"
                      onClick={() => {
                        handleLoadPortfolio(item);
                        navigateView({ view: 'create', template: item.templateId || 'simple-white' });
                      }}
                    >
                      <Edit3 size={14} /> Continue Editing
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* ============================================================
                2. CHOOSE PORTFOLIO CREATION METHOD (HORIZONTAL)
                ============================================================ */}
            <section ref={methodSectionRef} className="pfv-card glass-card">
              <div className="pfv-card-header">
                <div className="pfv-title-group">
                  <span className="pfv-sec-num">2</span>
                  <div>
                    <h2 className="pfv-sec-heading">Choose Portfolio Creation Method</h2>
                    <p className="pfv-sec-sub">Pick how you want to create your portfolio.</p>
                  </div>
                </div>
              </div>

              <div className="pfv-methods-row">
                {/* Method 1: Generate by Choosing Template -> Style Categories Page */}
                <div className={`pfv-method-card ${portfolio.creationMethod === 'template' || portfolio.creationMethod === 'manual' ? 'active' : ''}`}>
                  <div className="pfv-method-top">
                    <div className="pfv-method-icon"><Layout size={22} /></div>
                    <div>
                      <div style={{ fontWeight: '800', fontSize: '1.02rem', color: 'var(--text-primary)' }}>
                        Generate by Choosing Template
                      </div>
                      <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                        Choose Simple, Intermediate, or Premium styles, preview live templates, customize, and generate.
                      </div>
                    </div>
                  </div>
                  <button type="button" className="btn-orange-gradient pfv-btn-primary" onClick={handleOpenStylesPage}>
                    <Layout size={16} />
                    <span>Generate by Choosing Template</span>
                  </button>
                </div>

                {/* Method 2: Generate Portfolio Using AI */}
                <div className={`pfv-method-card ${portfolio.creationMethod === 'ai' ? 'active' : ''}`}>
                  <div className="pfv-method-top">
                    <div className="pfv-method-icon"><Bot size={22} /></div>
                    <div>
                      <div style={{ fontWeight: '800', fontSize: '1.02rem', color: 'var(--text-primary)' }}>
                        Generate Portfolio Using AI
                      </div>
                      <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                        Generate structured portfolio content tailored to your target role using AI.
                      </div>
                    </div>
                  </div>

                  <div className="pfv-field-group">
                    <label className="pfv-label" htmlFor="pfv-ai-role">Target Role for AI Generation</label>
                    <input
                      id="pfv-ai-role"
                      type="text"
                      className="pfv-input"
                      value={aiRoleInput}
                      onChange={(e) => setAiRoleInput(e.target.value)}
                      placeholder="e.g. Full Stack Developer, AI Engineer, Data Analyst..."
                    />
                  </div>

                  <button
                    type="button"
                    className="btn-orange-gradient pfv-btn-primary"
                    disabled={isGeneratingAI}
                    onClick={handleGenerateWithAI}
                  >
                    {isGeneratingAI ? <RefreshCw size={16} className="spin-icon" /> : <Sparkles size={16} />}
                    <span>{isGeneratingAI ? 'Generating Portfolio with AI...' : 'Generate by AI'}</span>
                  </button>
                </div>
              </div>
            </section>

            {/* ============================================================
                3. PUBLISH PORTFOLIO
                ============================================================ */}
            <section className="pfv-card glass-card glow-card-orange">
              <div className="pfv-card-header">
                <div className="pfv-title-group">
                  <span className="pfv-sec-num">3</span>
                  <div>
                    <h2 className="pfv-sec-heading"><Globe size={20} className="orange-text" /> Publish Portfolio</h2>
                    <p className="pfv-sec-sub">
                      Active Template: <strong>{selectedTemplateObj.name}</strong> ({selectedTemplateObj.category.toUpperCase()}). Preview full-screen, publish, download HTML, or change template.
                    </p>
                  </div>
                </div>
              </div>

              {portfolio.isPublished && portfolio.publishedUrl && (
                <div style={{ padding: '14px 16px', borderRadius: '12px', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.35)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <div style={{ fontSize: '0.84rem', fontWeight: '800', color: '#10b981', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <CheckCircle2 size={16} /> Portfolio Published Live
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-primary)', wordBreak: 'break-all' }}>
                    {portfolio.publishedUrl}
                  </div>
                </div>
              )}

              <div className="pfv-publish-actions">
                <button type="button" className="pfv-btn-secondary" onClick={handleOpenPreviewPage}>
                  <ExternalLink size={16} />
                  <span>Preview Portfolio</span>
                </button>

                <button type="button" className="btn-orange-gradient pfv-btn-primary" onClick={handlePublishPortfolio}>
                  <Globe size={16} />
                  <span>{portfolio.isPublished ? 'Republish Portfolio' : 'Publish Portfolio'}</span>
                </button>

                <button type="button" className="pfv-btn-secondary" onClick={handleCopyPublicUrl}>
                  {urlCopied ? <Check size={16} /> : <Copy size={16} />}
                  <span>{urlCopied ? 'Public Portfolio URL Copied!' : 'Copy Public Portfolio URL'}</span>
                </button>

                <button type="button" className="pfv-btn-secondary" onClick={handleDownloadPortfolio}>
                  <Download size={16} />
                  <span>Download Portfolio</span>
                </button>

                <button
                  type="button"
                  className="pfv-btn-secondary"
                  onClick={() => navigateView({ view: 'create', template: selectedTemplateObj.id })}
                >
                  <Edit3 size={16} />
                  <span>Edit & Customize Content</span>
                </button>

                <button type="button" className="pfv-btn-secondary" onClick={handleOpenStylesPage}>
                  <Layout size={16} />
                  <span>Change Template</span>
                </button>

                {portfolio.isPublished && (
                  <button type="button" className="pfv-btn-danger" style={{ justifyContent: 'center', padding: '10px 16px' }} onClick={handleUnpublishPortfolio}>
                    <X size={16} />
                    <span>Unpublish Portfolio</span>
                  </button>
                )}
              </div>
            </section>
          </>
        )}
      </div>

      {toastMsg && (
        <div
          style={{
            position: 'fixed',
            bottom: '84px',
            right: '24px',
            zIndex: 99999,
            background: '#0f172a',
            color: '#ffffff',
            padding: '12px 20px',
            borderRadius: '10px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.25)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontSize: '0.88rem',
            fontWeight: '600'
          }}
        >
          <CheckCircle2 size={18} style={{ color: '#10b981' }} />
          <span>{toastMsg}</span>
        </div>
      )}
    </main>
  );
}

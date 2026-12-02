import React from 'react';
import { ArrowLeft, Check, Eye, Sparkles } from 'lucide-react';
import PortfolioTemplateRenderer from './PortfolioTemplateRenderer';
import {
  TEMPLATE_CATEGORIES,
  SAMPLE_DEMO_PORTFOLIO,
  getTemplatesByCategory
} from './portfolioTemplatesConfig';

export default function TemplateGalleryView({
  categoryId,
  selectedTemplateId,
  onBackToCategories,
  onPreviewTemplate,
  onSelectTemplate
}) {
  const category = TEMPLATE_CATEGORIES.find((c) => c.id === categoryId) || TEMPLATE_CATEGORIES[0];
  const templates = getTemplatesByCategory(category.id);

  return (
    <section className="pfv-card glass-card glow-card-orange">
      <div className="pfv-card-header">
        <div className="pfv-title-group">
          <button type="button" className="pfv-btn-secondary" onClick={onBackToCategories}>
            <ArrowLeft size={16} /> Back to Categories
          </button>
          <div>
            <h1 className="pfv-sec-heading">
              <Sparkles size={20} className="orange-text" />
              <span>{category.title} Templates</span>
              <span className="pfv-count-pill">{templates.length} Templates</span>
            </h1>
            <p className="pfv-sec-sub">{category.description}</p>
          </div>
        </div>
      </div>

      <div className="pfv-gallery-grid">
        {templates.map((template, index) => {
          const isSelected = selectedTemplateId === template.id;
          return (
            <article
              key={template.id}
              className={`pfv-gallery-card ${isSelected ? 'selected' : ''}`}
            >
              <div className="pfv-thumb-viewport">
                {isSelected && (
                  <span className="pfv-thumb-selected-badge">
                    <Check size={12} /> Selected
                  </span>
                )}
                <div className="pfv-thumb-scaler">
                  <PortfolioTemplateRenderer
                    templateId={template.id}
                    portfolioData={SAMPLE_DEMO_PORTFOLIO}
                    isThumbnail
                  />
                </div>
              </div>

              <div className="pfv-gallery-card-body">
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                    <h3 style={{ margin: 0, fontSize: '1.02rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                      {index + 1}. {template.name}
                    </h3>
                  </div>
                  <p style={{ margin: '6px 0 0', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    {template.description}
                  </p>
                </div>

                <div className="pfv-gallery-card-actions">
                  <button
                    type="button"
                    className="pfv-btn-secondary"
                    onClick={() => onPreviewTemplate(template.id)}
                  >
                    <Eye size={15} />
                    <span>Preview</span>
                  </button>

                  <button
                    type="button"
                    className="btn-orange-gradient pfv-btn-primary"
                    onClick={() => onSelectTemplate(template.id)}
                  >
                    <Check size={15} />
                    <span>{isSelected ? 'Use Template' : 'Select Template'}</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

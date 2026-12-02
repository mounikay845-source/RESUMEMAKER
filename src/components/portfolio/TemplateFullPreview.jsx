import React from 'react';
import { ArrowLeft, Check, Sparkles } from 'lucide-react';
import PortfolioTemplateRenderer from './PortfolioTemplateRenderer';
import { SAMPLE_DEMO_PORTFOLIO, getTemplateById } from './portfolioTemplatesConfig';

export default function TemplateFullPreview({
  templateId,
  portfolioData,
  customization,
  onBackToTemplates,
  onSelectTemplate
}) {
  const template = getTemplateById(templateId);

  return (
    <section className="pfv-card glass-card glow-card-orange">
      <div className="pfv-preview-topbar">
        <div className="pfv-title-group">
          <button type="button" className="pfv-btn-secondary" onClick={onBackToTemplates}>
            <ArrowLeft size={16} /> Back to Templates
          </button>
          <div>
            <h1 className="pfv-sec-heading">
              <Sparkles size={19} className="orange-text" />
              <span>{template.name}</span>
              <span className="pfv-count-pill">{template.category.toUpperCase()}</span>
            </h1>
            <p className="pfv-sec-sub">{template.description}</p>
          </div>
        </div>

        <button
          type="button"
          className="btn-orange-gradient pfv-btn-primary"
          onClick={() => onSelectTemplate(template.id)}
        >
          <Check size={16} />
          <span>Select This Template</span>
        </button>
      </div>

      <div className="pfv-fullpreview-frame">
        <PortfolioTemplateRenderer
          templateId={template.id}
          portfolioData={SAMPLE_DEMO_PORTFOLIO}
          customization={portfolioData?.templateId === template.id ? customization : undefined}
        />
      </div>
    </section>
  );
}

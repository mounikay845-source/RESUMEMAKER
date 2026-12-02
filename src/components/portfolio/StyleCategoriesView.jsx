import React from 'react';
import { ArrowLeft, ArrowRight, Layers, Sparkles, Crown, Feather } from 'lucide-react';
import { TEMPLATE_CATEGORIES } from './portfolioTemplatesConfig';

const CATEGORY_ICONS = {
  simple: Feather,
  intermediate: Layers,
  premium: Crown
};

export default function StyleCategoriesView({ onSelectCategory, onBackHome }) {
  return (
    <section className="pfv-card glass-card glow-card-orange">
      <div className="pfv-card-header">
        <div className="pfv-title-group">
          <button type="button" className="pfv-btn-secondary" onClick={onBackHome}>
            <ArrowLeft size={16} /> Back
          </button>
          <div>
            <h1 className="pfv-sec-heading">
              <Sparkles size={20} className="orange-text" />
              <span>Choose Your Portfolio Style</span>
            </h1>
            <p className="pfv-sec-sub">
              Pick a design tier below to explore 10 curated templates crafted for that style.
            </p>
          </div>
        </div>
      </div>

      <div className="pfv-categories-grid">
        {TEMPLATE_CATEGORIES.map((category) => {
          const IconComponent = CATEGORY_ICONS[category.id] || Layers;
          return (
            <article
              key={category.id}
              className="pfv-category-card"
              onClick={() => onSelectCategory(category.id)}
            >
              <div>
                <div className="pfv-category-visual" style={{ background: category.gradient }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="pfv-category-badge">{category.badge}</span>
                    <IconComponent size={20} style={{ color: '#ffffff' }} />
                  </div>
                  <div className="pfv-category-mock-bars">
                    <div className="pfv-category-mock-bar" style={{ width: '68%', background: category.previewAccent }} />
                    <div className="pfv-category-mock-bar" style={{ width: '92%' }} />
                    <div className="pfv-category-mock-bar" style={{ width: '54%' }} />
                  </div>
                </div>

                <div className="pfv-category-meta-row" style={{ marginTop: '14px' }}>
                  <h2 style={{ margin: 0, fontSize: '1.22rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                    {category.title}
                  </h2>
                  <span className="pfv-count-pill">{category.count} Templates</span>
                </div>

                <p style={{ margin: '10px 0 0', fontSize: '0.88rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                  {category.description}
                </p>
              </div>

              <button
                type="button"
                className="btn-orange-gradient pfv-btn-primary"
                style={{ width: '100%' }}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectCategory(category.id);
                }}
              >
                <span>Explore Templates</span>
                <ArrowRight size={16} />
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}

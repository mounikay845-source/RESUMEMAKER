import React from 'react';
import { Sparkles } from 'lucide-react';
import './HomeHeroBanner.css';

export default function HomeHeroBanner() {
  return (
    <section className="home-hero-banner glass-card glow-card-orange">
      <div className="hero-top-badge">
        <Sparkles size={14} className="badge-sparkle-icon" />
        <span>Your AI-Powered Career Co-Pilot</span>
      </div>

      <h1 className="hero-main-heading">
        Craft Professional Resumes, Build Portfolios & <span className="highlight-gradient">Land Your Dream Role</span>
      </h1>

      <p className="hero-description-text">
        Welcome to <strong>CareerCraft</strong> — the all-in-one smart career platform. Easily generate ATS-optimized resumes, launch custom web portfolios, track your application progress, and practice AI mock interviews to accelerate your career journey.
      </p>
    </section>
  );
}

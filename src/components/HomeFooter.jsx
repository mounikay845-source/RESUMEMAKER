import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  Send, 
  CheckCircle2, 
  Building2,
  Globe,
  FileText,
  Briefcase,
  Mic,
  Heart
} from 'lucide-react';
import './HomeFooter.css';

export default function HomeFooter() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setEmail('');
    }
  };

  return (
    <footer className="home-footer-wrapper">
      {/* 1. Stay Connected & Newsletter Bar */}
      <div className="stay-connected-bar glass-card glow-card-orange">
        <div className="connected-left">
          <div className="brand-connected-title">
            <Sparkles size={20} className="sparkle-icon" />
            <span>Stay connected with <strong>CareerCraft</strong></span>
          </div>

          {/* Clean Inline SVG Social Icons */}
          <div className="social-icons-row">
            {/* LinkedIn */}
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-link" title="LinkedIn" aria-label="LinkedIn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                <rect x="2" y="9" width="4" height="12"/>
                <circle cx="4" cy="4" r="2"/>
              </svg>
            </a>

            {/* X / Twitter */}
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-link" title="X / Twitter" aria-label="X / Twitter">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
              </svg>
            </a>

            {/* GitHub */}
            <a href="https://github.com" target="_blank" rel="noreferrer" className="social-link" title="GitHub" aria-label="GitHub">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
                <path d="M9 18c-4.51 2-5-2-7-2"/>
              </svg>
            </a>

            {/* Instagram */}
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-link" title="Instagram" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </a>

            {/* YouTube */}
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="social-link" title="YouTube" aria-label="YouTube">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/>
                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Newsletter Signup Box */}
        <div className="connected-right">
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input 
              type="email" 
              className="newsletter-input" 
              placeholder="Enter email for weekly ATS tips..." 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="newsletter-btn orange-gradient">
              {subscribed ? (
                <>
                  <CheckCircle2 size={15} /> Subscribed!
                </>
              ) : (
                <>
                  <Send size={15} /> Join Free
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* 2. Company Hiring Partners Section with Authentic SVG Logos */}
      <div className="hiring-partners-card glass-card">
        <div className="hiring-header-row">
          <div className="hiring-title-box">
            <Building2 size={18} className="building-icon" />
            <span className="hiring-heading">Our candidates were hired by<span className="asterisk">*</span>:</span>
          </div>
          <span className="hiring-subtext">50,000+ career offers landed worldwide</span>
        </div>

        {/* Company Logos Grid with Vector SVG Brand Icons */}
        <div className="company-logos-grid">
          {/* TCS */}
          <div className="company-logo-chip" title="Tata Consultancy Services">
            <svg height="28" viewBox="0 0 100 30" fill="none" className="brand-svg">
              <path d="M6 4h18v4H17v18h-4V8H6V4z" fill="currentColor"/>
              <path d="M28 15c0-6.6 5.4-12 12-12s12 5.4 12 12-5.4 12-12 12S28 21.6 28 15zm19.8 0c0-4.3-3.5-7.8-7.8-7.8s-7.8 3.5-7.8 7.8 3.5 7.8 7.8 7.8 7.8-3.5 7.8-7.8z" fill="currentColor"/>
              <path d="M56 19c1.8 2.4 4.7 4 8 4 4.4 0 8-3.6 8-8s-3.6-8-8-8c-3.3 0-6.2 1.6-8 4v-4h-4v20h4v-4z" fill="currentColor"/>
              <text x="80" y="21" fontFamily="Outfit, sans-serif" fontWeight="900" fontSize="14" fill="currentColor">TCS</text>
            </svg>
          </div>

          {/* L&T (Larsen & Toubro) */}
          <div className="company-logo-chip" title="Larsen & Toubro">
            <svg height="28" viewBox="0 0 130 30" fill="none" className="brand-svg">
              <rect x="0" y="3" width="24" height="24" rx="4" fill="#00529b"/>
              <text x="4" y="20" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="13" fill="#ffffff">L&T</text>
              <text x="32" y="21" fontFamily="Outfit, sans-serif" fontWeight="800" fontSize="14" fill="currentColor">LARSEN & TOUBRO</text>
            </svg>
          </div>

          {/* DHL */}
          <div className="company-logo-chip" title="DHL Logistics">
            <svg height="26" viewBox="0 0 95 30" fill="none" className="brand-svg">
              <rect x="0" y="4" width="95" height="22" rx="4" fill="#ffcc00"/>
              <text x="14" y="21" fontFamily="Impact, Arial, sans-serif" fontWeight="900" fontSize="18" fontStyle="italic" fill="#d40511" letterSpacing="1">DHL</text>
            </svg>
          </div>

          {/* Cognizant */}
          <div className="company-logo-chip" title="Cognizant">
            <svg height="26" viewBox="0 0 120 30" fill="none" className="brand-svg">
              <circle cx="12" cy="15" r="10" stroke="#0033a0" strokeWidth="3.5"/>
              <path d="M12 8l3.5 7-3.5 7-3.5-7 3.5-7z" fill="#0033a0"/>
              <text x="28" y="21" fontFamily="Outfit, sans-serif" fontWeight="700" fontSize="15" fill="currentColor">Cognizant</text>
            </svg>
          </div>

          {/* Mahindra */}
          <div className="company-logo-chip" title="Mahindra & Mahindra">
            <svg height="26" viewBox="0 0 115 30" fill="none" className="brand-svg">
              <path d="M4 18C8 10 12 6 16 6s8 4 12 12c-4-4-8-6-12-6s-8 2-12 6z" fill="#e31837"/>
              <path d="M0 22c5-7 11-10 16-10s11 3 16 10c-5-4-11-6-16-6s-11 2-16 6z" fill="#e31837"/>
              <text x="36" y="21" fontFamily="Outfit, sans-serif" fontWeight="800" fontSize="15" fill="currentColor">Mahindra</text>
            </svg>
          </div>

          {/* Deloitte */}
          <div className="company-logo-chip" title="Deloitte">
            <svg height="26" viewBox="0 0 110 30" fill="none" className="brand-svg">
              <text x="0" y="22" fontFamily="Outfit, sans-serif" fontWeight="900" fontSize="22" fill="currentColor" letterSpacing="-0.5">Deloitte</text>
              <circle cx="102" cy="20" r="3.5" fill="#86bc25"/>
            </svg>
          </div>

          {/* Infosys */}
          <div className="company-logo-chip" title="Infosys">
            <svg height="26" viewBox="0 0 95 30" fill="none" className="brand-svg">
              <text x="0" y="22" fontFamily="Georgia, serif" fontWeight="bold" fontSize="22" fill="#007cc3" letterSpacing="-0.5">Infosys</text>
            </svg>
          </div>

          {/* Microsoft */}
          <div className="company-logo-chip" title="Microsoft">
            <svg height="26" viewBox="0 0 120 30" fill="none" className="brand-svg">
              <rect x="0" y="4" width="10" height="10" fill="#f25022"/>
              <rect x="12" y="4" width="10" height="10" fill="#7fba00"/>
              <rect x="0" y="16" width="10" height="10" fill="#00a4ef"/>
              <rect x="12" y="16" width="10" height="10" fill="#ffb900"/>
              <text x="29" y="21" fontFamily="Segoe UI, sans-serif" fontWeight="600" fontSize="16" fill="currentColor">Microsoft</text>
            </svg>
          </div>

          {/* Google */}
          <div className="company-logo-chip" title="Google">
            <svg height="26" viewBox="0 0 100 30" fill="none" className="brand-svg">
              <path d="M10 15c0-.7-.1-1.4-.2-2.1H0v4.2h5.8c-.3 1.5-1.2 2.8-2.5 3.7v3.1h4c2.4-2.2 3.7-5.4 3.7-8.9z" fill="#4285F4"/>
              <path d="M5 21c-2.4 0-4.4-1.6-5.1-3.8H-4v3.2C-2.4 23.2 1.2 25.2 5 25.2c2.9 0 5.4-1 7.2-2.7l-3.5-2.7c-1 .7-2.2 1.2-3.7 1.2z" fill="#34A853" transform="translate(5, -0.2)"/>
              <path d="M0 14.1c-.2-.7-.3-1.4-.3-2.1s.1-1.4.3-2.1V6.7H-4C-4.8 8.3-5.2 10.1-5.2 12s.4 3.7 1.2 5.3l4-3.2z" fill="#FBBC05" transform="translate(5, 0)"/>
              <path d="M5 4.8c1.6 0 3 .5 4.1 1.6l3.1-3.1C10.4 1.6 7.9.5 5 .5 1 .5-2.6 2.5-4 5.7l4 3.1c.7-2.2 2.7-4 5.1-4z" fill="#EA4335" transform="translate(5, 0)"/>
              <text x="26" y="21" fontFamily="Outfit, sans-serif" fontWeight="700" fontSize="17" fill="currentColor">Google</text>
            </svg>
          </div>
        </div>

        <div className="hiring-disclaimer">
          *CareerCraft is an independent AI platform helping job seekers craft ATS-friendly resumes and build web portfolios. Company logos are trademarks of their respective owners.
        </div>
      </div>

      {/* 3. Bottom Links & Copyright Footer */}
      <div className="footer-links-bottom">
        <div className="footer-quick-nav">
          <button onClick={() => navigate('/resume')} className="footer-nav-link">
            <FileText size={14} /> Resume Builder
          </button>
          <button onClick={() => navigate('/portfolio')} className="footer-nav-link">
            <Globe size={14} /> Web Portfolio
          </button>
          <button onClick={() => navigate('/apply')} className="footer-nav-link">
            <Briefcase size={14} /> Job Tracker
          </button>
          <button onClick={() => navigate('/interview')} className="footer-nav-link">
            <Mic size={14} /> AI Interview Coach
          </button>
        </div>

        <div className="footer-copyright-text">
          Made with <Heart size={14} className="heart-icon" /> for job seekers worldwide • © 2026 CareerCraft. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

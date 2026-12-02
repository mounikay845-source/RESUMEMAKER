import React from 'react';
import { ThumbsUp, Star, Award, CheckCircle2, Users } from 'lucide-react';
import './CareerAssistantAndTips.css';

export default function CareerAssistantAndTips() {
  return (
    <div className="bottom-cards-container">
      {/* User Satisfaction & Rating Social Proof Card */}
      <div className="user-rating-card glass-card glow-card-orange">
        <div className="rating-card-inner">
          <div className="rating-top-row">
            <div className="thumbs-up-icon-box">
              <ThumbsUp size={24} className="thumbs-icon" />
            </div>

            <div className="stars-badge">
              <div className="stars-list">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} className="star-filled" fill="#ff6b00" color="#ff6b00" />
                ))}
              </div>
              <span className="rating-score">4.9/5 Rating</span>
            </div>
          </div>

          <div className="rating-content-box">
            <h2 className="rating-main-heading">
              <span className="highlight-stat">88%</span> of users rate their <span className="brand-highlight">CareerCraft</span> experience positively<span className="asterisk">*</span>
            </h2>

            <div className="rating-pills-row">
              <div className="proof-pill">
                <CheckCircle2 size={14} className="pill-check-icon" />
                <span>94% ATS Optimization Rate</span>
              </div>
              <div className="proof-pill">
                <Award size={14} className="pill-check-icon" />
                <span>50,000+ Resumes & Portfolios Created</span>
              </div>
              <div className="proof-pill">
                <Users size={14} className="pill-check-icon" />
                <span>Verified Career Growth</span>
              </div>
            </div>
          </div>

          <div className="rating-footnote">
            *Based on a survey of 20,000+ active users.
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mic, ArrowRight } from 'lucide-react';
import './FeatureCards.css';

export default function FeatureCards() {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState('Frontend Developer');

  const interviewQuestions = {
    'Frontend Developer': "How do you optimize React component re-renders?",
    'Fullstack Developer': "How do you design a scalable REST vs GraphQL API?",
    'AI Engineer': "Explain RAG (Retrieval-Augmented Generation) architecture."
  };

  const handleStartVoiceAnswer = () => {
    navigate('/interview', { state: { role: selectedRole } });
  };

  return (
    <div className="feature-cards-grid">
      {/* 1. AI Mock Interview Coach */}
      <div className="feature-card glass-card glow-card-orange">
        <div className="card-top">
          <div className="feature-header">
            <div className="feature-icon-box orange">
              <Mic size={18} />
            </div>
            <h3 className="feature-title">AI Mock Interview Coach</h3>
            <span className="badge-live orange-badge">LIVE AI</span>
          </div>
          <p className="feature-subtitle">
            Practice real technical questions with voice feedback & AI scoring.
          </p>
        </div>

        {/* Interactive Interview Sandbox */}
        <div className="sandbox-box interview-box">
          <div className="sandbox-selector-row">
            <span className="selector-label">Role:</span>
            <select 
              className="sandbox-select" 
              value={selectedRole} 
              onChange={(e) => setSelectedRole(e.target.value)}
            >
              <option value="Frontend Developer">Frontend Developer</option>
              <option value="Fullstack Developer">Fullstack Developer</option>
              <option value="AI Engineer">AI Engineer</option>
            </select>
          </div>

          <div className="interview-q-card">
            <div className="q-badge">Question #1</div>
            <div className="q-text">
              "{interviewQuestions[selectedRole]}"
            </div>
          </div>

          <div className="interview-controls">
            <button className="btn-interactive orange-gradient" onClick={handleStartVoiceAnswer}>
              <Mic size={15} />
              <span>Start Voice Answer</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

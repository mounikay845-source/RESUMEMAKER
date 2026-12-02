import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Resume from './pages/Resume';
import Portfolio from './pages/Portfolio';
import PortfolioPreview from './pages/PortfolioPreview';
import Apply from './pages/Apply';
import Profile from './pages/Profile';
import Interview from './pages/Interview';
import AIResumeWizard from './pages/AIResumeWizard';
import ATSAnalyzer from './pages/ATSAnalyzer';
import BottomNav from './components/BottomNav';
import './index.css';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  useEffect(() => {
    // Always default to light mode
    document.body.classList.remove('dark-mode');
    document.body.classList.add('light-mode');
    localStorage.setItem('theme', 'light');
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/ats-analyzer" element={<ATSAnalyzer />} />
          <Route path="/ai-resume-generator" element={<AIResumeWizard />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/portfolio-preview" element={<PortfolioPreview />} />
          <Route path="/apply" element={<Apply />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/interview" element={<Interview />} />
          <Route path="/settings" element={<Profile />} />
          <Route path="/help" element={<Profile />} />
          <Route path="/login" element={<Profile />} />
        </Routes>

        <BottomNav />
      </div>
    </Router>
  );
}

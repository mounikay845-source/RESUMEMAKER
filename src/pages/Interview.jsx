import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  ArrowLeft, 
  Mic, 
  Square, 
  RotateCcw, 
  Sparkles, 
  Award, 
  CheckCircle2, 
  Volume2, 
  ChevronRight,
  ShieldCheck,
  BrainCircuit,
  Lightbulb
} from 'lucide-react';
import Header from '../components/Header';
import './InterviewPage.css';

export default function Interview() {
  const navigate = useNavigate();
  const location = useLocation();

  // Get initial role from route state if passed, default to Frontend Developer
  const initialRole = location.state?.role || 'Frontend Developer';
  const [selectedRole, setSelectedRole] = useState(initialRole);
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);

  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [hasRecorded, setHasRecorded] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);

  const interviewQuestions = {
    'Frontend Developer': [
      {
        question: "How do you optimize React component re-renders?",
        difficulty: "Intermediate",
        skills: ["React 19", "Memoization", "Virtual DOM"]
      },
      {
        question: "Explain the Virtual DOM and how React reconciliation works.",
        difficulty: "Advanced",
        skills: ["Fiber Architecture", "Diffing Algorithm"]
      },
      {
        question: "How do you manage state in large-scale React applications?",
        difficulty: "Intermediate",
        skills: ["Redux Toolkit", "Zustand", "Context API"]
      }
    ],
    'Fullstack Developer': [
      {
        question: "How do you design a scalable REST vs GraphQL API?",
        difficulty: "Advanced",
        skills: ["REST", "GraphQL", "Schema Design"]
      },
      {
        question: "Explain indexing strategies in MongoDB vs PostgreSQL.",
        difficulty: "Intermediate",
        skills: ["B-Tree Index", "Query Optimization"]
      },
      {
        question: "How do you secure authentication tokens in web applications?",
        difficulty: "Advanced",
        skills: ["JWT", "HttpOnly Cookies", "OAuth 2.0"]
      }
    ],
    'AI Engineer': [
      {
        question: "Explain RAG (Retrieval-Augmented Generation) architecture.",
        difficulty: "Advanced",
        skills: ["Vector DB", "Embeddings", "LLM Context"]
      },
      {
        question: "How do you evaluate and fine-tune LLM prompt responses?",
        difficulty: "Intermediate",
        skills: ["Prompt Engineering", "Evaluation Metrics"]
      },
      {
        question: "What is vector embeddings and how do vector databases work?",
        difficulty: "Advanced",
        skills: ["Cosine Similarity", "Pinecone/Weaviate"]
      }
    ]
  };

  // Recording timer effect
  useEffect(() => {
    let timer;
    if (isRecording) {
      timer = setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      setRecordingSeconds(0);
    }
    return () => clearInterval(timer);
  }, [isRecording]);

  const currentQuestionList = interviewQuestions[selectedRole] || interviewQuestions['Frontend Developer'];
  const currentQuestionObj = currentQuestionList[activeQuestionIndex] || currentQuestionList[0];

  const handleStartRecording = () => {
    setIsRecording(true);
    setHasRecorded(false);
    setShowFeedback(false);
    setIsAnalyzing(false);
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    setIsAnalyzing(true);

    setTimeout(() => {
      setIsAnalyzing(false);
      setHasRecorded(true);
      setShowFeedback(true);
    }, 2000);
  };

  const handleNextQuestion = () => {
    setIsRecording(false);
    setIsAnalyzing(false);
    setHasRecorded(false);
    setShowFeedback(false);
    setActiveQuestionIndex((prev) => (prev + 1) % currentQuestionList.length);
  };

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainingSecs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="interview-page-wrapper">
      <Header />

      <main className="interview-page-container">
        {/* Top Back & Title Bar */}
        <div className="interview-top-nav">
          <button 
            className="btn-back-home orange-theme"
            onClick={() => navigate('/')}
          >
            <ArrowLeft size={18} />
            <span>Back to Home</span>
          </button>

          <div className="interview-page-title-badge">
            <BrainCircuit size={20} className="title-icon" />
            <h1>AI Mock Interview Coach</h1>
            <span className="live-pill">LIVE AI</span>
          </div>
        </div>

        {/* Role Selector Bar */}
        <div className="role-selector-card glass-card glow-card-orange">
          <div className="role-selector-header">
            <span className="label-text">Select Target Career Track:</span>
            <div className="role-buttons-grid">
              {Object.keys(interviewQuestions).map((role) => (
                <button
                  key={role}
                  className={`role-tab-btn ${selectedRole === role ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedRole(role);
                    setActiveQuestionIndex(0);
                    setIsRecording(false);
                    setIsAnalyzing(false);
                    setHasRecorded(false);
                    setShowFeedback(false);
                  }}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Recording Suite Card */}
        <div className="interview-main-card glass-card glow-card-orange">
          {/* Question Meta Row */}
          <div className="question-header">
            <span className="question-index-badge">
              Question #{activeQuestionIndex + 1} of {currentQuestionList.length}
            </span>
            <span className={`difficulty-badge ${currentQuestionObj.difficulty.toLowerCase()}`}>
              {currentQuestionObj.difficulty}
            </span>
          </div>

          <h2 className="current-question-text">
            "{currentQuestionObj.question}"
          </h2>

          <div className="skills-tags-row">
            <span className="skills-label">Skills Evaluated:</span>
            {currentQuestionObj.skills.map((skill, idx) => (
              <span key={idx} className="skill-pill">{skill}</span>
            ))}
          </div>

          {/* Interactive Voice Studio Box */}
          <div className="voice-studio-container">
            {/* 1. Initial State */}
            {!isRecording && !isAnalyzing && !showFeedback && (
              <div className="studio-initial-box">
                <div className="mic-outer-ring pulse">
                  <Mic size={36} className="mic-main-icon" />
                </div>
                <p className="mic-instructions">
                  Click below when ready. The AI will record your spoken answer and evaluate your STAR response structure.
                </p>
                <button 
                  className="btn-start-answer orange-gradient"
                  onClick={handleStartRecording}
                >
                  <Mic size={18} />
                  <span>Start Voice Answer</span>
                </button>
              </div>
            )}

            {/* 2. Active Recording State */}
            {isRecording && (
              <div className="studio-recording-box">
                <div className="recording-header-status">
                  <span className="live-rec-dot"></span>
                  <span className="rec-status-text">Recording Audio...</span>
                  <span className="timer-count">{formatTime(recordingSeconds)}</span>
                </div>

                {/* Animated Sound Wave Visualizer */}
                <div className="audio-wave-visualizer">
                  <span className="wave-bar bar-1"></span>
                  <span className="wave-bar bar-2"></span>
                  <span className="wave-bar bar-3"></span>
                  <span className="wave-bar bar-4"></span>
                  <span className="wave-bar bar-5"></span>
                  <span className="wave-bar bar-6"></span>
                  <span className="wave-bar bar-7"></span>
                  <span className="wave-bar bar-8"></span>
                </div>

                <button 
                  className="btn-stop-recording"
                  onClick={handleStopRecording}
                >
                  <Square size={16} />
                  <span>Stop & Analyze Answer</span>
                </button>
              </div>
            )}

            {/* 3. AI Analyzing State */}
            {isAnalyzing && (
              <div className="studio-analyzing-box">
                <div className="ai-spinner-box">
                  <Sparkles size={32} className="sparkle-spin" />
                </div>
                <h3 className="analyzing-title">Analyzing Speech & STAR Structure...</h3>
                <p className="analyzing-subtitle">Checking keyword density, confidence score, and technical precision.</p>
              </div>
            )}

            {/* 4. Complete Feedback Report */}
            {showFeedback && (
              <div className="studio-feedback-box fadeIn">
                <div className="feedback-score-header">
                  <div className="score-circle">
                    <span className="score-number">94</span>
                    <span className="score-max">/100</span>
                  </div>

                  <div className="score-details">
                    <h3 className="feedback-result-title">Excellent Response!</h3>
                    <div className="metrics-pills">
                      <span className="metric-tag">
                        <CheckCircle2 size={13} /> STAR Structure: Complete
                      </span>
                      <span className="metric-tag">
                        <Award size={13} /> Confidence: High (96%)
                      </span>
                    </div>
                  </div>
                </div>

                <div className="feedback-body">
                  <div className="feedback-section">
                    <h4 className="feedback-heading">
                      <Sparkles size={15} /> AI Detailed Analysis
                    </h4>
                    <p className="feedback-paragraph">
                      You clearly articulated how React reconciliation works and highlighted key techniques like memoization and key prop stability.
                    </p>
                  </div>

                  <div className="feedback-section tip">
                    <h4 className="feedback-heading">
                      <Lightbulb size={15} /> AI Pro Suggestion for 100% Score
                    </h4>
                    <p className="feedback-paragraph">
                      Mentioning <code>useTransition</code> or React 19 Compiler automatic memoization would make your answer stand out to principal interviewers!
                    </p>
                  </div>
                </div>

                <div className="feedback-actions-row">
                  <button 
                    className="btn-secondary-action"
                    onClick={handleStartRecording}
                  >
                    <RotateCcw size={15} /> Re-record Answer
                  </button>
                  <button 
                    className="btn-primary-action orange-gradient"
                    onClick={handleNextQuestion}
                  >
                    <span>Next Question</span>
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* STAR Method Reference Footer Banner */}
        <div className="star-tips-card glass-card">
          <div className="tips-header">
            <ShieldCheck size={20} className="tip-icon" />
            <h3>Pro Interview Tip: The STAR Framework</h3>
          </div>
          <div className="star-grid">
            <div className="star-item">
              <strong>S - Situation:</strong> Set the context of your problem.
            </div>
            <div className="star-item">
              <strong>T - Task:</strong> Describe your specific responsibility.
            </div>
            <div className="star-item">
              <strong>A - Action:</strong> Explain the exact steps you took.
            </div>
            <div className="star-item">
              <strong>R - Result:</strong> Share measurable outcomes & metrics.
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

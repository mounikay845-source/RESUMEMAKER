import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Globe, Briefcase, Send } from 'lucide-react';
import './CareerWorkflow.css';

export default function CareerWorkflow() {
  const navigate = useNavigate();

  const steps = [
    {
      id: 'build-cv',
      icon: FileText,
      title: 'Build CV',
      description: 'Create a standout CV that highlights your strengths',
      path: '/resume',
    },
    {
      id: 'create-portfolio',
      icon: Globe,
      title: 'Build Portfolio',
      description: 'Showcase your work & skills with a live website',
      path: '/portfolio',
    },
    {
      id: 'explore',
      icon: Briefcase,
      title: 'Explore jobs',
      description: 'Discover opportunities matching your experience',
      path: '/apply',
    },
    {
      id: 'apply',
      icon: Send,
      title: 'Start applying',
      description: 'Apply with confidence and track applications',
      path: '/apply',
    }
  ];

  return (
    <section className="career-workflow-card glass-card glow-card-orange" aria-label="Career Journey Steps">
      <div className="workflow-steps-grid">
        {steps.map((step, index) => {
          const IconComponent = step.icon;
          const isLast = index === steps.length - 1;

          return (
            <React.Fragment key={step.id}>
              <div 
                className="workflow-step-item"
                onClick={() => navigate(step.path)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate(step.path);
                  }
                }}
              >
                <div className="workflow-icon-container orange-theme">
                  <IconComponent className="workflow-step-icon" size={24} strokeWidth={2.2} />
                </div>
                
                <div className="workflow-text-block">
                  <h3 className="workflow-step-title">{step.title}</h3>
                  <p className="workflow-step-desc">{step.description}</p>
                </div>
              </div>

              {!isLast && (
                <div className="workflow-dotted-connector" aria-hidden="true">
                  <span className="dot"></span>
                  <span className="dot"></span>
                  <span className="dot"></span>
                  <span className="dot"></span>
                  <span className="dot"></span>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </section>
  );
}

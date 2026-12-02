import React from 'react';
import { Award, Briefcase, ExternalLink, GitBranch, GraduationCap, Link2, Mail, MapPin, Phone } from 'lucide-react';
import { resolveTemplateContext } from './templateRenderHelpers';
import SimpleTemplatesView from './SimpleTemplatesView';
import IntermediateTemplatesView from './IntermediateTemplatesView';
import PremiumTemplatesView from './PremiumTemplatesView';
import './PortfolioTemplates30.css';

// Templates that already include dedicated inline Experience + Education + Contact rendering
const SELF_CONTAINED_FULL_IDS = new Set([
  'simple-white',
  'clean-professional',
  'classic-resume',
  'modern-essential',
  'elite-developer'
]);

export default function PortfolioTemplateRenderer({
  templateId,
  portfolioData,
  customization,
  isThumbnail = false,
  useSampleFallback = false
}) {
  const ctx = resolveTemplateContext({
    templateId,
    portfolioData,
    customization,
    isThumbnail,
    useSampleFallback
  });

  const { template, vis, personal, experience, education, certifications, cssVars } = ctx;

  let CategoryComponent = SimpleTemplatesView;
  if (template.category === 'intermediate') CategoryComponent = IntermediateTemplatesView;
  if (template.category === 'premium') CategoryComponent = PremiumTemplatesView;

  const showCommonCredsFooter = !isThumbnail && !SELF_CONTAINED_FULL_IDS.has(template.id);

  return (
    <div
      className={`pfv-t30 pfv-t30-cat-${template.category} pfv-t30-id-${template.id} ${isThumbnail ? 'is-thumb' : ''}`}
      style={cssVars}
    >
      <CategoryComponent ctx={ctx} />

      {showCommonCredsFooter && (
        <div className="pfv-t30-inner" style={{ paddingTop: 0 }}>
          {(vis.experience || vis.education || vis.certifications) && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px', marginTop: '8px' }}>
              {vis.experience && experience.length > 0 && (
                <section style={{ background: 'var(--t30-card-bg)', border: '1px solid var(--t30-border)', borderRadius: '12px', padding: '16px' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--t30-primary)', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px', textTransform: 'uppercase' }}>
                    <Briefcase size={14} /> Experience
                  </div>
                  {experience.map((ex, i) => (
                    <div key={i} style={{ marginBottom: i < experience.length - 1 ? '10px' : 0, fontSize: '0.82rem' }}>
                      <strong>{ex.jobTitle}</strong> {ex.companyName ? `— ${ex.companyName}` : ''}
                      {ex.duration && <div style={{ fontSize: '0.74rem', color: 'var(--t30-primary)' }}>{ex.duration}</div>}
                      {ex.responsibilities && <p style={{ margin: '4px 0 0', color: 'var(--t30-muted)' }}>{ex.responsibilities}</p>}
                    </div>
                  ))}
                </section>
              )}

              {vis.education && education.length > 0 && (
                <section style={{ background: 'var(--t30-card-bg)', border: '1px solid var(--t30-border)', borderRadius: '12px', padding: '16px' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--t30-primary)', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px', textTransform: 'uppercase' }}>
                    <GraduationCap size={14} /> Education
                  </div>
                  {education.map((ed, i) => (
                    <div key={i} style={{ marginBottom: i < education.length - 1 ? '10px' : 0, fontSize: '0.82rem' }}>
                      <strong>{ed.degreeBranch}</strong>
                      <div style={{ fontSize: '0.74rem', color: 'var(--t30-secondary)' }}>
                        {ed.collegeName} {ed.graduationYear ? `• ${ed.graduationYear}` : ''} {ed.cgpa ? `• CGPA ${ed.cgpa}` : ''}
                      </div>
                      {ed.additionalEducation && <p style={{ margin: '4px 0 0', color: 'var(--t30-muted)' }}>{ed.additionalEducation}</p>}
                    </div>
                  ))}
                </section>
              )}

              {vis.certifications && certifications.length > 0 && (
                <section style={{ background: 'var(--t30-card-bg)', border: '1px solid var(--t30-border)', borderRadius: '12px', padding: '16px' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--t30-primary)', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px', textTransform: 'uppercase' }}>
                    <Award size={14} /> Certifications
                  </div>
                  {certifications.map((c, i) => (
                    <div key={i} style={{ marginBottom: i < certifications.length - 1 ? '8px' : 0, fontSize: '0.82rem' }}>
                      <strong>{c.title}</strong>
                      <div style={{ fontSize: '0.74rem', color: 'var(--t30-muted)' }}>{c.issuer} {c.year ? `• ${c.year}` : ''}</div>
                    </div>
                  ))}
                </section>
              )}
            </div>
          )}

          {vis.contact && (
            <footer style={{ marginTop: '14px', background: 'var(--t30-card-bg)', border: '1px solid var(--t30-border)', borderRadius: '12px', padding: '14px 18px', display: 'flex', flexWrap: 'wrap', gap: '14px 22px', fontSize: '0.82rem', color: 'var(--t30-muted)' }}>
              {personal.email && <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}><Mail size={13} style={{ color: 'var(--t30-primary)' }} /> {personal.email}</span>}
              {personal.phone && <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}><Phone size={13} style={{ color: 'var(--t30-primary)' }} /> {personal.phone}</span>}
              {personal.location && <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}><MapPin size={13} style={{ color: 'var(--t30-primary)' }} /> {personal.location}</span>}
              {personal.githubUrl && <a href={personal.githubUrl} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontWeight: 700 }}><GitBranch size={13} /> GitHub</a>}
              {personal.linkedinUrl && <a href={personal.linkedinUrl} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontWeight: 700 }}><Link2 size={13} /> LinkedIn</a>}
              {personal.websiteUrl && <a href={personal.websiteUrl} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontWeight: 700 }}><ExternalLink size={13} /> Website</a>}
            </footer>
          )}
        </div>
      )}
    </div>
  );
}

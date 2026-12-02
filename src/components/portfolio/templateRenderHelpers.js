import { DEFAULT_SECTION_VISIBILITY, SAMPLE_DEMO_PORTFOLIO, getTemplateById } from './portfolioTemplatesConfig';

export const SKILL_GROUP_LABELS = [
  { key: 'programmingLanguages', label: 'Languages' },
  { key: 'frontendTechnologies', label: 'Frontend' },
  { key: 'backendTechnologies', label: 'Backend' },
  { key: 'databases', label: 'Databases' },
  { key: 'toolsAndTechnologies', label: 'Tools' },
  { key: 'softSkills', label: 'Soft Skills' }
];

export function resolveTemplateContext({ templateId, portfolioData, customization, isThumbnail, useSampleFallback }) {
  const template = getTemplateById(templateId);
  const custom = customization || {};
  const primary = custom.primaryColor || template.primaryColor;
  const secondary = custom.secondaryColor || template.secondaryColor;
  const fontFamily = custom.fontStyle || template.fontFamily;
  const bgStyle = custom.backgroundStyle || 'template-default';
  const vis = { ...DEFAULT_SECTION_VISIBILITY, ...(custom.sectionVisibility || {}) };

  let palette = {
    pageBg: template.pageBg,
    cardBg: template.cardBg,
    textColor: template.textColor,
    mutedColor: template.mutedColor,
    borderColor: template.borderColor,
    heroBg: template.heroBg,
    heroText: template.heroText
  };

  if (bgStyle === 'clean-light') {
    palette = {
      pageBg: '#ffffff',
      cardBg: '#f8fafc',
      textColor: '#0f172a',
      mutedColor: '#475569',
      borderColor: '#e2e8f0',
      heroBg: '#f8fafc',
      heroText: '#0f172a'
    };
  } else if (bgStyle === 'soft-tint') {
    palette = {
      pageBg: '#f1f5f9',
      cardBg: '#ffffff',
      textColor: '#0f172a',
      mutedColor: '#475569',
      borderColor: '#cbd5e1',
      heroBg: '#e2e8f0',
      heroText: '#0f172a'
    };
  } else if (bgStyle === 'deep-dark') {
    palette = {
      pageBg: '#090d16',
      cardBg: '#111827',
      textColor: '#f8fafc',
      mutedColor: '#94a3b8',
      borderColor: 'rgba(255,255,255,0.14)',
      heroBg: `linear-gradient(135deg, #090d16 0%, ${primary}44 100%)`,
      heroText: '#f8fafc'
    };
  } else if (bgStyle === 'gradient-mesh') {
    palette = {
      pageBg: `linear-gradient(135deg, #0f172a 0%, ${primary}33 50%, ${secondary}33 100%)`,
      cardBg: 'rgba(15, 23, 42, 0.78)',
      textColor: '#f8fafc',
      mutedColor: '#cbd5e1',
      borderColor: 'rgba(255,255,255,0.2)',
      heroBg: `linear-gradient(135deg, ${primary} 0%, ${secondary} 100%)`,
      heroText: '#ffffff'
    };
  }

  const source = useSampleFallback
    ? {
        ...SAMPLE_DEMO_PORTFOLIO,
        ...portfolioData,
        personal: {
          ...SAMPLE_DEMO_PORTFOLIO.personal,
          ...(portfolioData?.personal || {}),
          fullName: portfolioData?.personal?.fullName?.trim() || SAMPLE_DEMO_PORTFOLIO.personal.fullName,
          professionalTitle: portfolioData?.personal?.professionalTitle?.trim() || SAMPLE_DEMO_PORTFOLIO.personal.professionalTitle,
          aboutMe: portfolioData?.personal?.aboutMe?.trim() || SAMPLE_DEMO_PORTFOLIO.personal.aboutMe
        }
      }
    : portfolioData || SAMPLE_DEMO_PORTFOLIO;

  const personal = source.personal || {};
  const skillsObj = source.skills || {};
  const skillGroups = SKILL_GROUP_LABELS
    .map((g) => ({ key: g.key, label: g.label, items: Array.isArray(skillsObj[g.key]) ? skillsObj[g.key] : [] }))
    .filter((g) => g.items.length > 0);
  const flatSkills = skillGroups.flatMap((g) => g.items);

  const projects = Array.isArray(source.projects) ? source.projects.filter((pr) => pr.name || pr.description) : [];
  const education = Array.isArray(source.education) ? source.education.filter((e) => e.collegeName || e.degreeBranch) : [];
  const experience = Array.isArray(source.experience) ? source.experience.filter((e) => e.companyName || e.jobTitle) : [];
  const certifications = Array.isArray(source.certifications) ? source.certifications.filter((c) => c.title || c.issuer) : [];

  const fullName = personal.fullName?.trim() || 'Your Name';
  const title = personal.professionalTitle?.trim() || 'Software Engineer';
  const about = personal.aboutMe?.trim() || personal.summaryTagline?.trim() || 'Designing clean interfaces and scalable backend software.';
  const initial = fullName.charAt(0).toUpperCase();

  const cssVars = {
    '--t30-primary': primary,
    '--t30-secondary': secondary,
    '--t30-page-bg': palette.pageBg,
    '--t30-card-bg': palette.cardBg,
    '--t30-text': palette.textColor,
    '--t30-muted': palette.mutedColor,
    '--t30-border': palette.borderColor,
    '--t30-hero-bg': palette.heroBg,
    '--t30-hero-text': palette.heroText,
    fontFamily
  };

  return {
    template,
    primary,
    secondary,
    fontFamily,
    palette,
    vis,
    personal,
    fullName,
    title,
    about,
    initial,
    skillGroups: isThumbnail ? skillGroups.slice(0, 3) : skillGroups,
    flatSkills: isThumbnail ? flatSkills.slice(0, 8) : flatSkills,
    projects: isThumbnail ? projects.slice(0, 2) : projects,
    education: isThumbnail ? education.slice(0, 1) : education,
    experience: isThumbnail ? experience.slice(0, 2) : experience,
    certifications: isThumbnail ? certifications.slice(0, 1) : certifications,
    isThumbnail,
    cssVars
  };
}

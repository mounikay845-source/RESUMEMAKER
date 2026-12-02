import { GoogleGenAI } from '@google/genai';
import { getGeminiApiKey, generateAIPortfolioData } from '../../services/aiService.js';
import {
  TEMPLATE_CATEGORIES,
  PORTFOLIO_TEMPLATES,
  DEFAULT_SECTION_VISIBILITY,
  getTemplateById,
  getTemplatesByCategory
} from './portfolioTemplatesConfig.js';
import { generateStandaloneHtmlForTemplate } from './portfolioTemplateHtmlBuilder.js';

export {
  TEMPLATE_CATEGORIES,
  PORTFOLIO_TEMPLATES,
  DEFAULT_SECTION_VISIBILITY,
  getTemplateById,
  getTemplatesByCategory
};

const SELECTED_TEMPLATE_STORAGE_KEY = 'careercraft_selected_portfolio_template';

export function getSavedTemplatePreference() {
  try {
    const raw = JSON.parse(localStorage.getItem(SELECTED_TEMPLATE_STORAGE_KEY) || 'null');
    if (raw && raw.templateId) {
      const tmpl = getTemplateById(raw.templateId);
      return { templateId: tmpl.id, templateCategory: tmpl.category };
    }
  } catch {
    // Ignore
  }
  return { templateId: 'simple-white', templateCategory: 'simple' };
}

export function saveTemplatePreference(templateId) {
  const tmpl = getTemplateById(templateId);
  try {
    localStorage.setItem(
      SELECTED_TEMPLATE_STORAGE_KEY,
      JSON.stringify({ templateId: tmpl.id, templateCategory: tmpl.category, savedAt: new Date().toISOString() })
    );
  } catch {
    // Ignore
  }
  return tmpl;
}

export const SKILL_GROUPS = [
  { key: 'programmingLanguages', label: 'Programming Languages', placeholder: 'e.g. Python, JavaScript, Java, C++' },
  { key: 'frontendTechnologies', label: 'Frontend Technologies', placeholder: 'e.g. React, HTML5, CSS3, Tailwind CSS' },
  { key: 'backendTechnologies', label: 'Backend Technologies', placeholder: 'e.g. Node.js, Express, FastAPI, Django' },
  { key: 'databases', label: 'Databases', placeholder: 'e.g. PostgreSQL, MySQL, MongoDB, Redis' },
  { key: 'toolsAndTechnologies', label: 'Tools and Technologies', placeholder: 'e.g. Git, GitHub, Docker, AWS, VS Code' },
  { key: 'softSkills', label: 'Soft Skills', placeholder: 'e.g. Problem Solving, Teamwork, Communication' }
];

const SKILL_CLASSIFIERS = {
  programmingLanguages: ['python', 'javascript', 'typescript', 'java', 'c++', 'c#', 'c', 'go', 'rust', 'php', 'ruby', 'kotlin', 'swift', 'r', 'scala'],
  frontendTechnologies: ['react', 'next.js', 'vue', 'angular', 'html', 'html5', 'css', 'css3', 'tailwind', 'bootstrap', 'redux', 'sass', 'svelte'],
  backendTechnologies: ['node.js', 'express', 'fastapi', 'django', 'flask', 'spring', 'spring boot', '.net', 'rest', 'graphql', 'microservices'],
  databases: ['sql', 'mysql', 'postgresql', 'mongodb', 'redis', 'sqlite', 'firebase', 'supabase', 'oracle', 'dynamodb'],
  toolsAndTechnologies: ['git', 'github', 'gitlab', 'docker', 'kubernetes', 'aws', 'azure', 'gcp', 'linux', 'jenkins', 'figma', 'jira', 'pytorch', 'tensorflow', 'vs code', 'microsoft office'],
  softSkills: ['communication', 'leadership', 'teamwork', 'problem solving', 'problem-solving', 'collaboration', 'analytical', 'time management', 'adaptability', 'mentoring']
};

export function classifySkillsIntoGroups(flatSkills = []) {
  const groups = {
    programmingLanguages: [],
    frontendTechnologies: [],
    backendTechnologies: [],
    databases: [],
    toolsAndTechnologies: [],
    softSkills: []
  };

  const addUnique = (arr, val) => {
    const clean = String(val || '').trim();
    if (!clean) return;
    if (!arr.some((x) => x.toLowerCase() === clean.toLowerCase())) {
      arr.push(clean);
    }
  };

  for (const raw of flatSkills) {
    const skill = String(raw || '').trim();
    if (!skill) continue;
    const lower = skill.toLowerCase();
    let placed = false;

    for (const [groupKey, keywords] of Object.entries(SKILL_CLASSIFIERS)) {
      if (keywords.some((k) => {
        if (lower === k) return true;
        if (k.length <= 2) return false;
        const escaped = k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        return new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`, 'i').test(lower);
      })) {
        addUnique(groups[groupKey], skill);
        placed = true;
        break;
      }
    }

    if (!placed) {
      addUnique(groups.toolsAndTechnologies, skill);
    }
  }

  return groups;
}

export function createInitialPortfolio(seedFromStorage = true) {
  let savedProfile = {};
  let savedSkills = [];
  let savedEdu = [];
  let savedResume = null;

  if (seedFromStorage) {
    try {
      savedProfile = JSON.parse(localStorage.getItem('userProfileData') || '{}');
      savedSkills = JSON.parse(localStorage.getItem('skillsList') || '[]');
      savedEdu = JSON.parse(localStorage.getItem('educationList') || '[]');
      savedResume = JSON.parse(localStorage.getItem('userResumeData') || 'null');
    } catch {
      // Ignore malformed storage
    }
  }

  const heading = savedResume?.heading || {};
  const fullName = savedProfile.name || heading.fullName || 'Mounika Gollamaryada';
  const title = savedProfile.role || savedProfile.title || heading.role || 'Computer Science & Engineering Student';
  const email = savedProfile.email || heading.email || 'mounikay845@gmail.com';
  const phone = savedProfile.phone || heading.phone || '6301732426';
  const location = savedProfile.location || heading.location || 'Kurnool, Andhra Pradesh';
  const aboutMe = savedProfile.bio || savedResume?.summary || 'Passionate Computer Science & Engineering undergraduate focused on building clean, responsive web applications and scalable software systems.';

  const combinedFlatSkills = [
    ...(Array.isArray(savedSkills) ? savedSkills : []),
    ...(savedResume?.skillsColumn1 || []),
    ...(savedResume?.skillsColumn2 || [])
  ];
  const fallbackFlatSkills = ['Python', 'Java', 'C', 'C++', 'React', 'HTML5', 'CSS3', 'Node.js', 'SQL', 'MySQL', 'Git & GitHub', 'Problem Solving'];
  const groupedSkills = classifySkillsIntoGroups(
    combinedFlatSkills.length > 0 ? combinedFlatSkills : fallbackFlatSkills
  );

  const educationSource = (Array.isArray(savedEdu) && savedEdu.length > 0)
    ? savedEdu.map((e, idx) => ({
        id: e.id || Date.now() + idx,
        collegeName: e.institution || '',
        degreeBranch: e.degree || '',
        graduationYear: e.year || '',
        cgpa: e.grade || '',
        additionalEducation: e.desc || ''
      }))
    : (savedResume?.academics && savedResume.academics.length > 0)
      ? savedResume.academics.map((a, idx) => ({
          id: a.id || Date.now() + idx,
          collegeName: a.institution || '',
          degreeBranch: a.degree || '',
          graduationYear: a.duration || '',
          cgpa: '',
          additionalEducation: Array.isArray(a.details) ? a.details.join(' ') : (a.details || '')
        }))
      : [
          {
            id: 1,
            collegeName: 'Madanapalle Institute of Technology & Science',
            degreeBranch: 'B.Tech in Computer Science & Engineering',
            graduationYear: '2026',
            cgpa: '8.9 / 10',
            additionalEducation: 'Coursework in Data Structures, Algorithms, DBMS, and Web Technologies.'
          }
        ];

  const experienceSource = (savedResume?.experience && savedResume.experience.length > 0)
    ? savedResume.experience.map((exp, idx) => ({
        id: exp.id || Date.now() + idx,
        companyName: exp.company || '',
        jobTitle: exp.role || '',
        internshipDetails: exp.internshipDetails || 'Software Engineering Internship',
        duration: exp.duration || '',
        responsibilities: Array.isArray(exp.details) ? exp.details.join('\n') : (exp.details || '')
      }))
    : [
        {
          id: 1,
          companyName: 'Tech Solutions Ltd.',
          jobTitle: 'Web Development Intern',
          internshipDetails: 'Frontend & REST API Development Track',
          duration: '2025 - Present',
          responsibilities: 'Built responsive React user interfaces and collaborated on REST API integrations.'
        }
      ];

  const projectsSource = (savedResume?.projects && savedResume.projects.length > 0)
    ? savedResume.projects.map((p, idx) => ({
        id: p.id || Date.now() + idx,
        name: p.title || '',
        image: p.image || '',
        description: p.description || p.details || p.desc || '',
        technologies: p.subtitle || '',
        githubUrl: p.githubUrl || 'https://github.com',
        liveDemoUrl: p.liveDemoUrl || ''
      }))
    : [
        {
          id: 1,
          name: 'Age and Gender Detection using CNN',
          image: '',
          description: 'Deep learning and computer vision application using Convolutional Neural Networks to predict age group and gender.',
          technologies: 'Python, TensorFlow, OpenCV, CNN',
          githubUrl: 'https://github.com',
          liveDemoUrl: ''
        }
      ];

  const savedPref = getSavedTemplatePreference();
  const defaultTmpl = getTemplateById(savedPref.templateId);

  return {
    id: `pf-${Date.now()}`,
    portfolioName: `${fullName.split(' ')[0] || 'My'} Portfolio`,
    templateId: defaultTmpl.id,
    templateCategory: defaultTmpl.category,
    creationMethod: 'manual',
    updatedAt: new Date().toISOString(),
    isPublished: false,
    publishedUrl: '',
    publishedAt: '',
    customization: {
      primaryColor: defaultTmpl.primaryColor,
      secondaryColor: defaultTmpl.secondaryColor,
      fontStyle: defaultTmpl.fontFamily,
      backgroundStyle: 'template-default',
      sectionVisibility: { ...DEFAULT_SECTION_VISIBILITY }
    },
    personal: {
      fullName: seedFromStorage ? fullName : '',
      professionalTitle: seedFromStorage ? title : '',
      profilePhoto: savedProfile.photoUrl || heading.photoUrl || '',
      aboutMe: seedFromStorage ? aboutMe : '',
      summaryTagline: seedFromStorage ? `Building reliable software and modern web experiences as a ${title}.` : '',
      email: seedFromStorage ? email : '',
      phone: seedFromStorage ? phone : '',
      location: seedFromStorage ? location : '',
      linkedinUrl: savedProfile.linkedin || 'https://linkedin.com',
      githubUrl: savedProfile.github || 'https://github.com',
      websiteUrl: ''
    },
    education: seedFromStorage ? educationSource : [
      { id: Date.now(), collegeName: '', degreeBranch: '', graduationYear: '', cgpa: '', additionalEducation: '' }
    ],
    experience: seedFromStorage ? experienceSource : [
      { id: Date.now() + 1, companyName: '', jobTitle: '', internshipDetails: '', duration: '', responsibilities: '' }
    ],
    skills: seedFromStorage ? groupedSkills : {
      programmingLanguages: [],
      frontendTechnologies: [],
      backendTechnologies: [],
      databases: [],
      toolsAndTechnologies: [],
      softSkills: []
    },
    projects: seedFromStorage ? projectsSource : [
      { id: Date.now() + 2, name: '', image: '', description: '', technologies: '', githubUrl: '', liveDemoUrl: '' }
    ],
    certifications: (savedResume?.certifications && savedResume.certifications.length > 0)
      ? savedResume.certifications.map((c, idx) => ({
          id: c.id || Date.now() + 100 + idx,
          title: c.title || c.name || '',
          issuer: c.issuer || c.organization || '',
          year: c.year || c.date || ''
        }))
      : []
  };
}

export function calculatePortfolioCompletion(portfolio) {
  if (!portfolio) return 0;
  const p = portfolio.personal || {};
  let score = 0;

  // Personal info (30%)
  if (p.fullName?.trim()) score += 6;
  if (p.professionalTitle?.trim()) score += 6;
  if (p.aboutMe?.trim()) score += 6;
  if (p.email?.trim()) score += 4;
  if (p.phone?.trim() || p.location?.trim()) score += 4;
  if (p.linkedinUrl?.trim() || p.githubUrl?.trim()) score += 4;

  // Education (15%)
  const validEdu = (portfolio.education || []).some((e) => e.collegeName?.trim() && e.degreeBranch?.trim());
  if (validEdu) score += 15;

  // Experience (15%)
  const validExp = (portfolio.experience || []).some((e) => e.companyName?.trim() || e.jobTitle?.trim());
  if (validExp) score += 15;

  // Skills (15%)
  const totalSkills = Object.values(portfolio.skills || {}).reduce((sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0), 0);
  if (totalSkills >= 5) score += 15;
  else if (totalSkills > 0) score += 8;

  // Projects (15%)
  const validProj = (portfolio.projects || []).some((pr) => pr.name?.trim() && pr.description?.trim());
  if (validProj) score += 15;

  // Template selected (10%)
  if (portfolio.templateId) score += 10;

  return Math.min(100, score);
}

/**
 * Parses extracted PDF/DOCX resume text into Portfolio state without inventing unverified items.
 */
export function mapExtractedResumeTextToPortfolio(text = '', currentPortfolio) {
  const base = currentPortfolio || createInitialPortfolio(false);
  const raw = String(text || '');
  const lines = raw.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

  const emailMatch = raw.match(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i);
  const phoneMatch = raw.match(/(?:\+?\d{1,3}[\s.-]?)?(?:\(?\d{3}\)?[\s.-]?)?\d{3}[\s.-]?\d{4}/);
  const linkedinMatch = raw.match(/https?:\/\/(?:www\.)?linkedin\.com\/[^\s,)]+/i);
  const githubMatch = raw.match(/https?:\/\/(?:www\.)?github\.com\/[^\s,)]+/i);

  const firstLine = lines.find((l) => l.length > 2 && l.length < 60 && !/@/.test(l)) || base.personal.fullName;

  // Extract skills matching known catalog terms present in the uploaded resume
  const lower = raw.toLowerCase();
  const detectedSkills = [];
  for (const list of Object.values(SKILL_CLASSIFIERS)) {
    for (const term of list) {
      const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`, 'i');
      if (regex.test(lower)) {
        detectedSkills.push(term.toUpperCase() === 'SQL' || term.toUpperCase() === 'HTML5' || term.toUpperCase() === 'CSS3'
          ? term.toUpperCase()
          : term.replace(/\b\w/g, (c) => c.toUpperCase()));
      }
    }
  }

  const grouped = classifySkillsIntoGroups(detectedSkills);

  // Extract section snippets heuristically
  const getSectionBlock = (headingRegex) => {
    const startIdx = lines.findIndex((l) => headingRegex.test(l));
    if (startIdx === -1) return [];
    const nextIdx = lines.findIndex((l, idx) => idx > startIdx && /^(summary|objective|skills|education|academic|experience|work|projects?|certifications?|achievements?)\b/i.test(l) && l.length < 40);
    return lines.slice(startIdx + 1, nextIdx === -1 ? Math.min(lines.length, startIdx + 8) : nextIdx);
  };

  const summaryLines = getSectionBlock(/^(summary|objective|profile|about)\b/i);
  const eduLines = getSectionBlock(/^(education|academic)\b/i);
  const expLines = getSectionBlock(/^(experience|work history|internship)\b/i);
  const projLines = getSectionBlock(/^(projects?)\b/i);

  return {
    ...base,
    creationMethod: 'import-resume',
    updatedAt: new Date().toISOString(),
    personal: {
      ...base.personal,
      fullName: firstLine || base.personal.fullName,
      email: emailMatch ? emailMatch[0] : base.personal.email,
      phone: phoneMatch ? phoneMatch[0] : base.personal.phone,
      linkedinUrl: linkedinMatch ? linkedinMatch[0] : base.personal.linkedinUrl,
      githubUrl: githubMatch ? githubMatch[0] : base.personal.githubUrl,
      aboutMe: summaryLines.length > 0 ? summaryLines.join(' ') : base.personal.aboutMe
    },
    skills: detectedSkills.length > 0 ? grouped : base.skills,
    education: eduLines.length > 0
      ? [{
          id: Date.now(),
          collegeName: eduLines[0] || '',
          degreeBranch: eduLines[1] || '',
          graduationYear: (eduLines.join(' ').match(/20\d{2}/) || [''])[0],
          cgpa: (eduLines.join(' ').match(/(?:cgpa|gpa|%)[:\s]*[\d.]+%?/i) || [''])[0],
          additionalEducation: eduLines.slice(2).join(' ')
        }]
      : base.education,
    experience: expLines.length > 0
      ? [{
          id: Date.now() + 1,
          companyName: expLines[0] || '',
          jobTitle: expLines[1] || base.personal.professionalTitle,
          internshipDetails: '',
          duration: (expLines.join(' ').match(/(?:20\d{2})\s*[-–—to]+\s*(?:20\d{2}|present|current)/i) || [''])[0],
          responsibilities: expLines.slice(2).join('\n') || expLines.join('\n')
        }]
      : base.experience,
    projects: projLines.length > 0
      ? [{
          id: Date.now() + 2,
          name: projLines[0] || 'Imported Project',
          image: '',
          description: projLines.slice(1).join(' ') || projLines[0] || '',
          technologies: detectedSkills.slice(0, 4).join(', '),
          githubUrl: githubMatch ? githubMatch[0] : base.personal.githubUrl,
          liveDemoUrl: ''
        }]
      : base.projects
  };
}

export function mapSavedBuilderResumeToPortfolio(currentPortfolio) {
  const base = currentPortfolio || createInitialPortfolio(false);
  const raw = localStorage.getItem('userResumeData');
  if (!raw) return null;
  const r = JSON.parse(raw);
  const h = r.heading || {};
  const flatSkills = [...(r.skillsColumn1 || []), ...(r.skillsColumn2 || [])];

  return {
    ...base,
    creationMethod: 'import-resume',
    updatedAt: new Date().toISOString(),
    personal: {
      ...base.personal,
      fullName: h.fullName || `${h.firstName || ''} ${h.surname || ''}`.trim() || base.personal.fullName,
      professionalTitle: h.role || base.personal.professionalTitle,
      profilePhoto: h.photoUrl || base.personal.profilePhoto,
      aboutMe: r.summary || base.personal.aboutMe,
      email: h.email || base.personal.email,
      phone: h.phone || base.personal.phone,
      location: h.location || base.personal.location
    },
    skills: flatSkills.length > 0 ? classifySkillsIntoGroups(flatSkills) : base.skills,
    education: (r.academics && r.academics.length > 0)
      ? r.academics.map((a, idx) => ({
          id: a.id || Date.now() + idx,
          collegeName: a.institution || '',
          degreeBranch: a.degree || '',
          graduationYear: a.duration || '',
          cgpa: '',
          additionalEducation: Array.isArray(a.details) ? a.details.join(' ') : (a.details || '')
        }))
      : base.education,
    experience: (r.experience && r.experience.length > 0)
      ? r.experience.map((exp, idx) => ({
          id: exp.id || Date.now() + idx,
          companyName: exp.company || '',
          jobTitle: exp.role || '',
          internshipDetails: '',
          duration: exp.duration || '',
          responsibilities: Array.isArray(exp.details) ? exp.details.join('\n') : (exp.details || '')
        }))
      : base.experience,
    projects: (r.projects && r.projects.length > 0)
      ? r.projects.map((p, idx) => ({
          id: p.id || Date.now() + idx,
          name: p.title || '',
          image: '',
          description: p.description || p.details || p.desc || '',
          technologies: p.subtitle || '',
          githubUrl: base.personal.githubUrl,
          liveDemoUrl: ''
        }))
      : base.projects
  };
}

/**
 * Generates an AI-populated portfolio using the existing aiService integration.
 */
export async function generatePortfolioUsingExistingAI(currentPortfolio, targetRole) {
  const base = currentPortfolio || createInitialPortfolio(true);
  const p = base.personal || {};
  const allSkills = Object.values(base.skills || {}).flat();

  const profilePayload = {
    name: p.fullName || 'Your Name',
    role: targetRole || p.professionalTitle || 'Software Engineer',
    email: p.email || 'you@example.com',
    phone: p.phone || '',
    location: p.location || '',
    bio: p.aboutMe || '',
    skills: allSkills.length > 0 ? allSkills : ['React', 'JavaScript', 'Python', 'SQL'],
    education: (base.education || []).map((e) => ({
      degree: e.degreeBranch,
      institution: e.collegeName,
      year: e.graduationYear
    })),
    achievements: []
  };

  const templateMap = {
    'modern-developer': 'ai-developer',
    'minimal-professional': 'simple',
    'creative-gradient': 'modern',
    'dark-developer': 'premium'
  };

  const aiData = await generateAIPortfolioData(
    profilePayload,
    { source: 'ai', targetRole: profilePayload.role },
    templateMap[base.templateId] || 'ai-developer'
  );

  return {
    ...base,
    creationMethod: 'ai',
    updatedAt: new Date().toISOString(),
    personal: {
      ...base.personal,
      fullName: aiData.name || base.personal.fullName,
      professionalTitle: aiData.role || profilePayload.role,
      aboutMe: aiData.about || base.personal.aboutMe,
      summaryTagline: aiData.tagline || base.personal.summaryTagline,
      email: aiData.email || base.personal.email,
      phone: aiData.phone || base.personal.phone,
      location: aiData.location || base.personal.location,
      linkedinUrl: aiData.linkedin || base.personal.linkedinUrl,
      githubUrl: aiData.github || base.personal.githubUrl
    },
    skills: aiData.skills?.length ? classifySkillsIntoGroups(aiData.skills) : base.skills,
    projects: (aiData.projects && aiData.projects.length > 0)
      ? aiData.projects.map((pr, idx) => ({
          id: Date.now() + idx,
          name: pr.title || '',
          image: '',
          description: pr.desc || '',
          technologies: pr.tech || '',
          githubUrl: pr.link && pr.link !== '#' ? pr.link : base.personal.githubUrl,
          liveDemoUrl: ''
        }))
      : base.projects,
    experience: (aiData.experience && aiData.experience.length > 0)
      ? aiData.experience.map((ex, idx) => ({
          id: Date.now() + 100 + idx,
          companyName: ex.company || '',
          jobTitle: ex.role || '',
          internshipDetails: '',
          duration: ex.duration || '',
          responsibilities: ex.desc || ''
        }))
      : base.experience,
    education: (aiData.education && aiData.education.length > 0)
      ? aiData.education.map((ed, idx) => ({
          id: Date.now() + 200 + idx,
          collegeName: ed.institution || '',
          degreeBranch: ed.degree || '',
          graduationYear: ed.year || '',
          cgpa: base.education?.[idx]?.cgpa || '',
          additionalEducation: base.education?.[idx]?.additionalEducation || ''
        }))
      : base.education
  };
}

function cleanSentenceGrammar(text = '') {
  const trimmed = String(text || '').trim();
  if (!trimmed) return '';
  return trimmed
    .split(/\r?\n/)
    .map((line) => {
      const s = line.replace(/\s+/g, ' ').trim();
      if (!s) return '';
      const capitalized = s.charAt(0).toUpperCase() + s.slice(1);
      return /[.!?]$/.test(capitalized) ? capitalized : `${capitalized}.`;
    })
    .filter(Boolean)
    .join('\n');
}

/**
 * Grounded AI Portfolio Enhancements using ONLY user's actual entered portfolio data.
 * Never invents qualifications, experience, or certifications.
 */
export async function enhancePortfolioWithAI({ action, portfolio }) {
  const p = portfolio.personal || {};
  const allSkills = Object.values(portfolio.skills || {}).flat();
  const projects = portfolio.projects || [];
  const education = portfolio.education || [];
  const experience = portfolio.experience || [];

  const apiKey = getGeminiApiKey();
  if (apiKey && apiKey !== 'your_gemini_api_key_here') {
    try {
      const ai = new GoogleGenAI({ apiKey });
      const prompt = `You are a truthful portfolio writing assistant.
Perform the requested action "${action}" using ONLY the candidate's actual data below.

CRITICAL RULES:
- NEVER invent new companies, job titles, degrees, CGPA, certifications, projects, or metrics that are not in the input.
- Only refine, organize, or correct the user's actual provided facts.

Candidate Actual Portfolio Data:
${JSON.stringify({ personal: { ...p, profilePhoto: undefined }, education, experience, skills: portfolio.skills, projects: projects.map((pr) => ({ ...pr, image: undefined })) })}

Return strict JSON (no markdown fences) matching this shape:
{
  "aboutMe": "string or null (only when action is about or grammar)",
  "summaryTagline": "string or null (only when action is summary or grammar)",
  "projectDescriptions": [{ "id": 1, "description": "improved description using only real facts" }],
  "experienceResponsibilities": [{ "id": 1, "responsibilities": "grammar-corrected text" }],
  "suggestedSkills": [{ "group": "programmingLanguages|frontendTechnologies|backendTechnologies|databases|toolsAndTechnologies|softSkills", "skill": "skill name", "reason": "short reason why relevant to user's title" }],
  "notes": "short explanation of changes"
}`;
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: { responseMimeType: 'application/json' }
      });
      const rawText = (response.text || '').replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(rawText);
      return { source: 'gemini', result: parsed };
    } catch (err) {
      console.warn('Portfolio Gemini enhancement failed, using grounded local engine:', err);
    }
  }

  // Grounded local fallback using ONLY actual entered portfolio details
  const title = p.professionalTitle || 'Software Developer';
  const topSkills = allSkills.slice(0, 5).join(', ');
  const latestEdu = education.find((e) => e.collegeName || e.degreeBranch);

  if (action === 'about') {
    const eduSnippet = latestEdu?.degreeBranch
      ? ` Currently pursuing/holding ${latestEdu.degreeBranch}${latestEdu.collegeName ? ` at ${latestEdu.collegeName}` : ''}.`
      : '';
    const skillSnippet = topSkills ? ` Experienced with ${topSkills}.` : '';
    const projSnippet = projects[0]?.name ? ` Recently built ${projects[0].name}.` : '';
    return {
      source: 'local',
      result: {
        aboutMe: `I am ${p.fullName || 'a dedicated professional'}, a ${title}${p.location ? ` based in ${p.location}` : ''}.${eduSnippet}${skillSnippet}${projSnippet} Focused on clean engineering, continuous learning, and practical problem-solving.`,
        notes: 'Generated About Me strictly from your entered personal, education, skill, and project details.'
      }
    };
  }

  if (action === 'summary') {
    const summary = topSkills
      ? `${title} skilled in ${topSkills}, building maintainable, user-focused solutions.`
      : `${title} committed to writing clean code and delivering reliable real-world software.`;
    return {
      source: 'local',
      result: {
        summaryTagline: summary,
        notes: 'Created a concise professional summary from your actual title and skills.'
      }
    };
  }

  if (action === 'projects') {
    return {
      source: 'local',
      result: {
        projectDescriptions: projects.map((pr) => {
          const baseDesc = cleanSentenceGrammar(pr.description || '');
          const techNote = pr.technologies?.trim() && !baseDesc.toLowerCase().includes(pr.technologies.toLowerCase())
            ? ` Built using ${pr.technologies.trim()}.`
            : '';
          return {
            id: pr.id,
            description: baseDesc ? `${baseDesc}${techNote}` : (pr.name ? `${pr.name}${techNote}` : '')
          };
        }),
        notes: 'Polished phrasing and clarity of your existing project descriptions without fabricating details.'
      }
    };
  }

  if (action === 'skills') {
    const titleLower = title.toLowerCase();
    const candidatePool = titleLower.includes('ai') || titleLower.includes('ml') || titleLower.includes('data')
      ? [
          { group: 'toolsAndTechnologies', skill: 'Scikit-learn', reason: 'Standard ML library complementing Python workflows' },
          { group: 'toolsAndTechnologies', skill: 'Docker', reason: 'Commonly used for reproducible ML/API deployment' },
          { group: 'databases', skill: 'PostgreSQL', reason: 'Reliable relational store for ML & app pipelines' },
          { group: 'softSkills', skill: 'Analytical Thinking', reason: 'Essential for model evaluation and debugging' }
        ]
      : [
          { group: 'programmingLanguages', skill: 'TypeScript', reason: 'Adds type safety to JavaScript & React apps' },
          { group: 'toolsAndTechnologies', skill: 'Docker', reason: 'Standard containerization tool for deployment' },
          { group: 'backendTechnologies', skill: 'REST APIs', reason: 'Core architecture pattern for frontend/backend integration' },
          { group: 'softSkills', skill: 'Technical Communication', reason: 'Key for cross-team engineering collaboration' }
        ];

    const existingLower = new Set(allSkills.map((s) => s.toLowerCase()));
    const filtered = candidatePool.filter((c) => !existingLower.has(c.skill.toLowerCase()));
    return {
      source: 'local',
      result: {
        suggestedSkills: filtered,
        notes: 'Recommended skills relevant to your title. Add only skills you genuinely know.'
      }
    };
  }

  // Grammar correction
  return {
    source: 'local',
    result: {
      aboutMe: cleanSentenceGrammar(p.aboutMe),
      summaryTagline: cleanSentenceGrammar(p.summaryTagline),
      projectDescriptions: projects.map((pr) => ({
        id: pr.id,
        description: cleanSentenceGrammar(pr.description)
      })),
      experienceResponsibilities: experience.map((ex) => ({
        id: ex.id,
        responsibilities: cleanSentenceGrammar(ex.responsibilities)
      })),
      notes: 'Corrected capitalization, spacing, and punctuation across your entered text.'
    }
  };
}

/**
 * Generates clean, self-contained responsive HTML for PortfolioPreview & Download.
 * Preserves the exact selected template's unique architecture, layout, colors, typography, and visibility.
 */
export function buildStandalonePortfolioHTML(portfolio) {
  return generateStandaloneHtmlForTemplate(portfolio);
}

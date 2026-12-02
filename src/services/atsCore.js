/**
 * Shared ATS Resume Analyzer & Job Description Engine
 * Used by both the Express backend (Option A) and the client-side SPA fallback (Option B).
 * All scores are computed directly from the uploaded resume text and pasted job description.
 */

const TECHNICAL_SKILLS_CATALOG = [
  'JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'C#', 'C', 'Go', 'Rust', 'Ruby', 'PHP', 'Swift', 'Kotlin', 'Scala', 'R',
  'React', 'React.js', 'Next.js', 'Vue', 'Vue.js', 'Angular', 'Svelte', 'Redux', 'HTML', 'HTML5', 'CSS', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'SASS',
  'Node.js', 'Express', 'Express.js', 'NestJS', 'Django', 'Flask', 'FastAPI', 'Spring Boot', 'Spring', 'ASP.NET', '.NET',
  'SQL', 'MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'SQLite', 'Oracle', 'Cassandra', 'DynamoDB', 'Firebase', 'Supabase',
  'REST', 'REST APIs', 'GraphQL', 'gRPC', 'WebSockets', 'Microservices',
  'AWS', 'Azure', 'GCP', 'Google Cloud', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins', 'CI/CD', 'Git', 'GitHub', 'GitLab', 'Linux',
  'Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision', 'PyTorch', 'TensorFlow', 'Keras', 'Scikit-learn', 'Pandas', 'NumPy',
  'LLM', 'LLMs', 'RAG', 'Transformers', 'OpenAI', 'LangChain', 'Hugging Face', 'Data Structures', 'Algorithms', 'OOP',
  'Jest', 'Vitest', 'Cypress', 'Playwright', 'Selenium', 'Unit Testing', 'Agile', 'Scrum', 'Jira', 'Figma', 'Power BI', 'Tableau', 'Excel'
];

const SOFT_SKILLS_CATALOG = [
  'communication', 'leadership', 'collaboration', 'teamwork', 'problem solving', 'problem-solving',
  'analytical', 'critical thinking', 'time management', 'adaptability', 'mentoring', 'stakeholder management',
  'presentation', 'ownership', 'attention to detail', 'cross-functional', 'self-motivated', 'agile', 'initiative'
];

const EDUCATION_TERMS = [
  { key: 'phd', label: 'Ph.D. / Doctorate', aliases: ['ph.d', 'phd', 'doctorate'] },
  { key: 'masters', label: "Master's Degree", aliases: ["master's", 'masters', 'm.tech', 'mtech', 'm.sc', 'msc', 'mba', 'm.s.', 'ms in'] },
  { key: 'bachelors', label: "Bachelor's Degree", aliases: ["bachelor's", 'bachelors', 'b.tech', 'btech', 'b.e.', 'b.e ', 'b.sc', 'bsc', 'b.s.', 'undergraduate', 'bs in'] },
  { key: 'diploma', label: 'Diploma / Associate', aliases: ['diploma', 'associate degree'] },
  { key: 'cs', label: 'Computer Science / IT / Engineering', aliases: ['computer science', 'software engineering', 'information technology', 'engineering', 'cse', 'it'] }
];

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'that', 'this', 'from', 'your', 'will', 'have', 'are', 'you', 'our', 'about', 'into',
  'able', 'work', 'working', 'role', 'job', 'team', 'company', 'looking', 'seeking', 'candidate', 'ideal', 'must',
  'should', 'strong', 'good', 'great', 'high', 'skills', 'skill', 'ability', 'experience', 'years', 'year', 'including',
  'such', 'using', 'used', 'based', 'across', 'within', 'their', 'they', 'them', 'who', 'what', 'when', 'where', 'how',
  'more', 'most', 'other', 'all', 'any', 'both', 'each', 'well', 'also', 'than', 'then', 'only', 'very', 'make', 'build',
  'building', 'develop', 'developing', 'development', 'design', 'designing', 'create', 'creating', 'ensure', 'support',
  'required', 'preferred', 'qualifications', 'responsibilities', 'requirements', 'description', 'apply', 'position',
  'full', 'time', 'part', 'remote', 'hybrid', 'onsite', 'plus', 'bonus', 'etc', 'like', 'knowledge', 'understanding'
]);

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function normalizeText(text = '') {
  return String(text)
    .replace(/\r\n/g, '\n')
    .replace(/\u00a0/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function containsTerm(haystackLower, term) {
  const cleanTerm = term.trim().toLowerCase();
  if (!cleanTerm) return false;
  // Handle punctuation-heavy terms like C++, C#, .NET, Node.js
  const hasSpecialChars = /[^a-z0-9\s]/.test(cleanTerm);
  const pattern = hasSpecialChars
    ? `(?:^|[^a-z0-9])${escapeRegex(cleanTerm)}(?:$|[^a-z0-9])`
    : `\\b${escapeRegex(cleanTerm)}\\b`;
  return new RegExp(pattern, 'i').test(haystackLower);
}

function uniqueStrings(list) {
  const seen = new Set();
  const out = [];
  for (const item of list) {
    const trimmed = String(item || '').trim();
    if (!trimmed) continue;
    const key = trimmed.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      out.push(trimmed);
    }
  }
  return out;
}

/**
 * Extracts structured requirements from Job Role + Job Description text.
 */
export function analyzeJobDescription(jobRole = '', jobDescription = '') {
  const combinedText = `${jobRole}\n${jobDescription}`.trim();
  const lower = combinedText.toLowerCase();

  const technicalSkills = uniqueStrings(
    TECHNICAL_SKILLS_CATALOG.filter((skill) => containsTerm(lower, skill))
  );

  const softSkills = uniqueStrings(
    SOFT_SKILLS_CATALOG.filter((skill) => containsTerm(lower, skill))
  );

  const educationRequirements = [];
  for (const edu of EDUCATION_TERMS) {
    if (edu.aliases.some((alias) => lower.includes(alias))) {
      educationRequirements.push(edu.label);
    }
  }

  // Experience requirements
  const yearsMatches = [...combinedText.matchAll(/(\d+)\s*(?:\+|plus)?\s*(?:-\s*(\d+))?\s*(?:years?|yrs?)\b/gi)];
  const parsedYears = yearsMatches
    .map((m) => parseInt(m[1], 10))
    .filter((n) => Number.isFinite(n) && n >= 0 && n <= 30);

  let minYearsRequired = parsedYears.length > 0 ? Math.min(...parsedYears) : null;
  let seniorityLevel = 'Not specified';
  if (/\b(senior|lead|staff|principal|architect)\b/i.test(combinedText)) {
    seniorityLevel = 'Senior / Lead';
    if (minYearsRequired === null) minYearsRequired = 4;
  } else if (/\b(mid[- ]?level|intermediate)\b/i.test(combinedText)) {
    seniorityLevel = 'Mid Level';
    if (minYearsRequired === null) minYearsRequired = 2;
  } else if (/\b(entry[- ]?level|junior|fresher|fresh graduate|intern|internship|graduate)\b/i.test(combinedText)) {
    seniorityLevel = 'Entry Level / Intern';
    if (minYearsRequired === null) minYearsRequired = 0;
  }

  const experienceRequirements = [];
  if (minYearsRequired !== null) {
    experienceRequirements.push(
      minYearsRequired === 0
        ? '0–1 years (Entry-level / Intern / Projects)'
        : `${minYearsRequired}+ years of relevant experience`
    );
  }
  if (seniorityLevel !== 'Not specified') {
    experienceRequirements.push(`Target level: ${seniorityLevel}`);
  }

  // Extract important domain keywords dynamically from JD + Role
  const tokenMatches = combinedText.toLowerCase().match(/[a-z][a-z0-9+#./-]{1,28}/g) || [];
  const freqMap = new Map();
  for (const rawToken of tokenMatches) {
    const token = rawToken.replace(/^[./-]+|[./-]+$/g, '');
    if (token.length < 2 || STOP_WORDS.has(token) || /^\d+$/.test(token)) continue;
    freqMap.set(token, (freqMap.get(token) || 0) + 1);
  }

  // Boost terms appearing in the job role
  const roleTokens = (jobRole.toLowerCase().match(/[a-z][a-z0-9+#./-]{1,28}/g) || [])
    .map((t) => t.replace(/^[./-]+|[./-]+$/g, ''))
    .filter((t) => t.length >= 2 && !STOP_WORDS.has(t));
  for (const rt of roleTokens) {
    freqMap.set(rt, (freqMap.get(rt) || 0) + 3);
  }

  const rankedTokens = [...freqMap.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([word]) => word)
    .slice(0, 22);

  const importantKeywords = uniqueStrings([
    ...technicalSkills,
    ...softSkills,
    ...rankedTokens
  ]).slice(0, 28);

  return {
    technicalSkills,
    softSkills,
    educationRequirements: uniqueStrings(educationRequirements),
    experienceRequirements: uniqueStrings(experienceRequirements),
    minYearsRequired,
    seniorityLevel,
    importantKeywords
  };
}

/**
 * Estimates candidate years of experience and checks sections from resume text.
 */
function inspectResumeStructure(resumeText) {
  const raw = String(resumeText || '');
  const lower = raw.toLowerCase();
  const normalized = normalizeText(raw);
  const words = normalized ? normalized.split(' ') : [];
  const wordCount = words.length;
  const lines = raw.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

  const hasEmail = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(raw);
  const hasPhone = /(?:\+?\d{1,3}[\s.-]?)?(?:\(?\d{3}\)?[\s.-]?)?\d{3}[\s.-]?\d{4}/.test(raw);
  const hasSummary = /\b(summary|objective|profile|about me|professional statement)\b/i.test(lower);
  const hasSkillsSection = /\b(skills|technologies|technical stack|competencies|tools)\b/i.test(lower);
  const hasExperienceSection = /\b(experience|employment|internship|work history|career)\b/i.test(lower);
  const hasProjectsSection = /\b(projects?|portfolio|capstone)\b/i.test(lower);
  const hasEducationSection = /\b(education|academic|degree|university|college|b\.?tech|bachelor|master|diploma)\b/i.test(lower);

  const bulletLines = lines.filter((l) => /^([•\-*▪◦]|\d+\.)\s+/.test(l)).length;
  const hasMetrics = /(\d+%|\$\d+|\d+\+\s*(?:users|clients|requests|projects|ms|sec)|x\s*faster|reduced\s+by|increased\s+by)/i.test(raw);

  // Estimate years from date ranges or explicit statements like "3 years of experience"
  const explicitYears = [...raw.matchAll(/(\d+)\s*\+?\s*(?:years?|yrs?)\s+(?:of\s+)?(?:experience|exp)/gi)]
    .map((m) => parseInt(m[1], 10))
    .filter((n) => Number.isFinite(n) && n <= 40);

  const currentYear = new Date().getFullYear();
  const dateRanges = [...raw.matchAll(/(20\d{2}|19\d{2})\s*[-–—to]+\s*(20\d{2}|present|current)/gi)];
  let rangeYears = 0;
  for (const m of dateRanges) {
    const start = parseInt(m[1], 10);
    const end = /present|current/i.test(m[2]) ? currentYear : parseInt(m[2], 10);
    if (end >= start && end - start <= 20) {
      rangeYears += Math.max(0.5, end - start);
    }
  }

  const detectedYears = explicitYears.length > 0
    ? Math.max(...explicitYears)
    : Number(Math.min(20, rangeYears).toFixed(1));

  // Education detected in resume
  const resumeEducation = [];
  for (const edu of EDUCATION_TERMS) {
    if (edu.aliases.some((alias) => lower.includes(alias))) {
      resumeEducation.push(edu.label);
    }
  }

  return {
    wordCount,
    lineCount: lines.length,
    bulletLines,
    hasEmail,
    hasPhone,
    hasSummary,
    hasSkillsSection,
    hasExperienceSection,
    hasProjectsSection,
    hasEducationSection,
    hasMetrics,
    detectedYears,
    resumeEducation: uniqueStrings(resumeEducation)
  };
}

/**
 * Calculates real weighted ATS compatibility score and produces detailed report.
 * Weights:
 * - Keyword matching: 35%
 * - Technical skills matching: 25%
 * - Education matching: 15%
 * - Experience & projects: 15%
 * - Resume formatting & readability: 10%
 */
export function analyzeResumeAgainstJD({ resumeText = '', jobRole = '', jobDescription = '' }) {
  const cleanResume = normalizeText(resumeText);
  const cleanJD = normalizeText(jobDescription);
  const cleanRole = normalizeText(jobRole);

  if (!cleanResume || cleanResume.length < 30) {
    throw new Error('Resume text is empty or too short to analyze.');
  }
  if (!cleanJD || cleanJD.length < 20) {
    throw new Error('Please paste a detailed job description (at least 20 characters) for accurate ATS analysis.');
  }

  const jd = analyzeJobDescription(cleanRole, cleanJD);
  const resumeLower = resumeText.toLowerCase();
  const structure = inspectResumeStructure(resumeText);

  // 1. Keyword matching (35%)
  const matchedKeywords = jd.importantKeywords.filter((kw) => containsTerm(resumeLower, kw));
  const missingKeywords = jd.importantKeywords.filter((kw) => !containsTerm(resumeLower, kw));
  const keywordMatchPct = jd.importantKeywords.length > 0
    ? Math.round((matchedKeywords.length / jd.importantKeywords.length) * 100)
    : 0;
  const keywordPoints = Math.round((keywordMatchPct / 100) * 35 * 10) / 10;

  // 2. Technical skills matching (25%)
  const matchedTechnicalSkills = jd.technicalSkills.filter((sk) => containsTerm(resumeLower, sk));
  const missingTechnicalSkills = jd.technicalSkills.filter((sk) => !containsTerm(resumeLower, sk));
  const matchedSoftSkills = jd.softSkills.filter((sk) => containsTerm(resumeLower, sk));
  const missingSoftSkills = jd.softSkills.filter((sk) => !containsTerm(resumeLower, sk));

  const skillsDenominator = jd.technicalSkills.length > 0
    ? jd.technicalSkills.length
    : Math.max(1, jd.importantKeywords.length);
  const skillsNumerator = jd.technicalSkills.length > 0
    ? matchedTechnicalSkills.length
    : matchedKeywords.length;
  const techSkillsMatchPct = Math.round((skillsNumerator / skillsDenominator) * 100);
  const techSkillsPoints = Math.round((techSkillsMatchPct / 100) * 25 * 10) / 10;

  // 3. Education matching (15%)
  let educationPct = 0;
  let educationStatus = 'warning';
  let educationDetail = '';

  if (jd.educationRequirements.length === 0) {
    if (structure.hasEducationSection || structure.resumeEducation.length > 0) {
      educationPct = 100;
      educationStatus = 'matched';
      educationDetail = 'Resume includes clear education credentials; the job description does not specify strict degree constraints.';
    } else {
      educationPct = 55;
      educationStatus = 'warning';
      educationDetail = 'No Education section was detected in the resume. Adding your degree/institute improves ATS parsing.';
    }
  } else {
    const matchedEdu = jd.educationRequirements.filter((req) => structure.resumeEducation.includes(req));
    if (matchedEdu.length === jd.educationRequirements.length) {
      educationPct = 100;
      educationStatus = 'matched';
      educationDetail = `Matches job education requirements (${matchedEdu.join(', ')}).`;
    } else if (matchedEdu.length > 0 || structure.hasEducationSection) {
      educationPct = matchedEdu.length > 0 ? 75 : 50;
      educationStatus = 'warning';
      educationDetail = matchedEdu.length > 0
        ? `Partial match (${matchedEdu.join(', ')}). Job mentions: ${jd.educationRequirements.join(', ')}.`
        : `Education section found, but JD specifically mentions: ${jd.educationRequirements.join(', ')}.`;
    } else {
      educationPct = 20;
      educationStatus = 'missing';
      educationDetail = `Job asks for ${jd.educationRequirements.join(', ')}, which was not clearly detected in the uploaded resume.`;
    }
  }
  const educationPoints = Math.round((educationPct / 100) * 15 * 10) / 10;

  // 4. Experience and projects (15%)
  let expScore = 0;
  if (structure.hasExperienceSection) expScore += 35;
  if (structure.hasProjectsSection) expScore += 30;
  if (structure.hasMetrics) expScore += 20;
  if (jd.minYearsRequired === null || jd.minYearsRequired === 0) {
    expScore += structure.hasExperienceSection || structure.hasProjectsSection ? 15 : 0;
  } else if (structure.detectedYears >= jd.minYearsRequired) {
    expScore += 15;
  } else if (structure.detectedYears > 0) {
    expScore += 8;
  }
  const experiencePct = Math.min(100, expScore);
  const experiencePoints = Math.round((experiencePct / 100) * 15 * 10) / 10;

  let experienceStatus = 'matched';
  let experienceDetail = '';
  if (experiencePct >= 80) {
    experienceStatus = 'matched';
    experienceDetail = `Strong experience/project coverage${structure.detectedYears > 0 ? ` (~${structure.detectedYears} yrs timeline detected)` : ''} with measurable impact or relevant sections.`;
  } else if (experiencePct >= 50) {
    experienceStatus = 'warning';
    experienceDetail = `Moderate match. ${!structure.hasMetrics ? 'Add quantified metrics (%, latency, users). ' : ''}${!structure.hasProjectsSection ? 'Include a dedicated Projects section. ' : ''}${jd.minYearsRequired && structure.detectedYears < jd.minYearsRequired ? `JD expects ~${jd.minYearsRequired}+ years.` : ''}`.trim();
  } else {
    experienceStatus = 'missing';
    experienceDetail = 'Experience and/or Projects sections appear sparse or lack clear dates and measurable outcomes.';
  }

  // 5. Resume formatting and readability (10%)
  const formattingIssues = [];
  let formatScore = 100;

  if (!structure.hasEmail) {
    formatScore -= 18;
    formattingIssues.push('Missing or unreadable email address in resume text.');
  }
  if (!structure.hasPhone) {
    formatScore -= 12;
    formattingIssues.push('Missing or unreadable phone number.');
  }
  if (!structure.hasSkillsSection) {
    formatScore -= 15;
    formattingIssues.push('No clear "Skills" section heading detected.');
  }
  if (!structure.hasEducationSection) {
    formatScore -= 12;
    formattingIssues.push('No clear "Education" section heading detected.');
  }
  if (!structure.hasExperienceSection && !structure.hasProjectsSection) {
    formatScore -= 18;
    formattingIssues.push('No "Experience" or "Projects" section heading detected.');
  }
  if (structure.bulletLines < 3) {
    formatScore -= 15;
    formattingIssues.push('Few bullet points detected; ATS scanners and recruiters prefer concise bulleted accomplishments.');
  }
  if (structure.wordCount < 180) {
    formatScore -= 18;
    formattingIssues.push(`Resume text is quite short (${structure.wordCount} words); consider adding fuller project/experience details.`);
  } else if (structure.wordCount > 1300) {
    formatScore -= 10;
    formattingIssues.push(`Resume is lengthy (${structure.wordCount} words); tightening to 1–2 pages improves readability.`);
  }

  const formattingPct = Math.max(10, Math.min(100, formatScore));
  const formattingPoints = Math.round((formattingPct / 100) * 10 * 10) / 10;

  const overallScore = Math.max(
    0,
    Math.min(
      100,
      Math.round(keywordPoints + techSkillsPoints + educationPoints + experiencePoints + formattingPoints)
    )
  );

  // Actionable suggestions derived strictly from real gaps
  const suggestions = [];
  if (missingTechnicalSkills.length > 0) {
    suggestions.push(`Only if you genuinely have experience with them, incorporate missing technical skills from the job description: ${missingTechnicalSkills.slice(0, 6).join(', ')}.`);
  }
  if (missingKeywords.length > 0) {
    suggestions.push(`Align terminology with the job posting where accurate to your actual work (missing terms: ${missingKeywords.slice(0, 6).join(', ')}).`);
  }
  if (!structure.hasMetrics) {
    suggestions.push('Add measurable impact numbers (e.g., percentage improvements, latency reduction, dataset size, or user counts) to existing bullet points.');
  }
  if (!structure.hasSummary) {
    suggestions.push('Add a concise 2–3 line Professional Summary tailored to the target job role at the top of your resume.');
  }
  for (const issue of formattingIssues) {
    suggestions.push(issue);
  }

  return {
    overallScore,
    scoreDisclaimer: 'Estimated ATS compatibility score calculated from your uploaded resume and pasted job description. Actual ATS platforms vary in parsing rules and ranking algorithms.',
    jobRole: cleanRole || 'Target Role',
    wordCount: structure.wordCount,
    breakdown: [
      { key: 'keywords', label: 'Keyword Matching', weight: 35, scorePct: keywordMatchPct, weightedPoints: keywordPoints },
      { key: 'technicalSkills', label: 'Technical Skills Matching', weight: 25, scorePct: techSkillsMatchPct, weightedPoints: techSkillsPoints },
      { key: 'education', label: 'Education Matching', weight: 15, scorePct: educationPct, weightedPoints: educationPoints },
      { key: 'experience', label: 'Experience & Projects', weight: 15, scorePct: experiencePct, weightedPoints: experiencePoints },
      { key: 'formatting', label: 'Formatting & Readability', weight: 10, scorePct: formattingPct, weightedPoints: formattingPoints }
    ],
    jdSummary: jd,
    matchedKeywords,
    missingKeywords,
    matchedTechnicalSkills,
    missingTechnicalSkills,
    matchedSoftSkills,
    missingSoftSkills,
    educationCompatibility: {
      status: educationStatus,
      scorePct: educationPct,
      detail: educationDetail,
      detectedInResume: structure.resumeEducation
    },
    experienceCompatibility: {
      status: experienceStatus,
      scorePct: experiencePct,
      detail: experienceDetail,
      detectedYears: structure.detectedYears,
      hasProjects: structure.hasProjectsSection,
      hasMetrics: structure.hasMetrics
    },
    formattingIssues,
    suggestions: uniqueStrings(suggestions)
  };
}

/**
 * Builds strict AI prompt for non-hallucinating ATS resume improvements.
 */
export function buildImprovementPrompt({ resumeText, jobRole, jobDescription, analysis }) {
  return `You are an ethical, precision ATS Resume Coach.
Analyze the candidate's actual uploaded resume text against the target role and job description.

CRITICAL INTEGRITY RULES:
1. NEVER invent, fabricate, or assume any work experience, job title, company, degree, certification, project, metric, or skill that is NOT already evidenced in the candidate's uploaded resume.
2. Only rewrite or strengthen bullet points, summaries, and project descriptions that ALREADY exist in the uploaded resume.
3. For missing JD skills/keywords, present them as verification recommendations ("Add only if you genuinely know this skill") rather than claiming the candidate used them.

Target Job Role: ${jobRole || 'Not specified'}

Job Description:
${jobDescription.slice(0, 3500)}

Candidate Uploaded Resume Text:
${resumeText.slice(0, 6000)}

Current ATS Gaps Detected:
- Missing Keywords: ${(analysis?.missingKeywords || []).slice(0, 12).join(', ') || 'None'}
- Missing Technical Skills: ${(analysis?.missingTechnicalSkills || []).slice(0, 10).join(', ') || 'None'}

Respond strictly with valid JSON matching this schema (no markdown fences):
{
  "summarySuggestion": {
    "current": "Existing summary from resume or 'No dedicated summary detected'",
    "improved": "Stronger 2-3 sentence summary using ONLY facts, education, projects, and skills present in the resume",
    "reason": "Why this improves ATS alignment"
  },
  "keywordSuggestions": [
    {
      "keyword": "keyword from JD",
      "guidance": "Where to naturally reflect this term if applicable to existing resume work"
    }
  ],
  "bulletImprovements": [
    {
      "original": "Exact weak line or bullet from the resume",
      "improved": "Stronger action-verb rewrite preserving truthfulness without inventing metrics",
      "reason": "How this improves clarity and ATS impact"
    }
  ],
  "projectImprovements": [
    {
      "projectName": "Exact project name from resume",
      "original": "Existing project description from resume",
      "improved": "Clearer, impact-focused project description using only existing facts",
      "reason": "Why this strengthens relevance to the target role"
    }
  ],
  "skillRecommendations": [
    {
      "skill": "Technical skill from JD",
      "note": "Verify you have practical experience with this before adding to your Skills section"
    }
  ]
}`;
}

/**
 * Deterministic grounded fallback suggestions when no Gemini API key is configured.
 * Strictly transforms existing resume lines without inventing facts.
 */
export function buildGroundedFallbackImprovements({ resumeText = '', jobRole = '', analysis }) {
  const rawSegments = String(resumeText)
    .split(/\r?\n|[•▪◦]/)
    .map((l) => l.trim())
    .filter((l) => l.length > 25 && l.length < 240);

  const lines = rawSegments.length > 0
    ? rawSegments
    : String(resumeText).split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter((s) => s.length > 25 && s.length < 240);

  const weakBullets = lines
    .filter((l) => /^([•\-*▪◦]\s*)?(worked on|helped with|responsible for|made|created|did|used|built|developed)/i.test(l))
    .slice(0, 3);

  const candidateLines = weakBullets.length > 0 ? weakBullets : lines.slice(0, 2);

  const verbUpgrades = [
    { match: /^(worked on|helped with)\s+/i, replace: 'Contributed to the engineering and delivery of ' },
    { match: /^responsible for\s+/i, replace: 'Managed and executed ' },
    { match: /^made\s+/i, replace: 'Engineered and built ' },
    { match: /^used\s+/i, replace: 'Applied ' }
  ];

  const bulletImprovements = candidateLines.map((line) => {
    const clean = line.replace(/^[•\-*▪◦]\s*/, '');
    let improved = clean;
    for (const rule of verbUpgrades) {
      if (rule.match.test(improved)) {
        improved = improved.replace(rule.match, rule.replace);
        break;
      }
    }
    if (improved === clean) {
      improved = `Executed ${clean.charAt(0).toLowerCase()}${clean.slice(1)}`;
    }
    return {
      original: clean,
      improved,
      reason: 'Replaces passive phrasing with stronger ATS-friendly action verbs while preserving your exact original facts.'
    };
  });

  const matchedSkills = (analysis?.matchedTechnicalSkills || []).slice(0, 5);
  const roleLabel = jobRole || 'the target role';
  const summaryImproved = matchedSkills.length > 0
    ? `Detail-oriented candidate targeting ${roleLabel} with hands-on background in ${matchedSkills.join(', ')}. Focused on applying verified technical foundations, structured problem-solving, and clean engineering practices to deliver reliable outcomes.`
    : `Motivated candidate targeting ${roleLabel}, bringing documented academic and project experience in software engineering and collaborative problem-solving.`;

  return {
    summarySuggestion: {
      current: 'Derived from your uploaded resume profile',
      improved: summaryImproved,
      reason: 'Places your verified matching skills and target role focus in the top summary for faster ATS and recruiter scanning.'
    },
    keywordSuggestions: (analysis?.missingKeywords || []).slice(0, 6).map((kw) => ({
      keyword: kw,
      guidance: `If "${kw}" accurately describes work you already performed, use this exact phrasing in your Summary or relevant Project/Experience bullets.`
    })),
    bulletImprovements,
    projectImprovements: [],
    skillRecommendations: (analysis?.missingTechnicalSkills || []).slice(0, 6).map((skill) => ({
      skill,
      note: `Requested in the job description. Add "${skill}" to your Skills section only if you already possess practical familiarity with it.`
    }))
  };
}

// AI Service for Resume Generation & Enhancement using Google Gemini API & Smart Local Fallback
import { GoogleGenAI } from '@google/genai';

/**
 * Gets the configured Gemini API key from localStorage or environment variables
 */
export function getGeminiApiKey() {
  const localKey = localStorage.getItem('gemini_api_key');
  if (localKey && localKey.trim()) {
    return localKey.trim();
  }
  return import.meta.env.VITE_GEMINI_API_KEY || '';
}

/**
 * Saves a custom Gemini API key into localStorage
 */
export function setGeminiApiKey(key) {
  if (!key) {
    localStorage.removeItem('gemini_api_key');
  } else {
    localStorage.setItem('gemini_api_key', key.trim());
  }
}

/**
 * Main AI Generation Entry Point
 */
export async function generateAIResumeData(wizardData, candidateProfile = {}) {
  const apiKey = getGeminiApiKey();

  if (apiKey) {
    try {
      console.log('🤖 Invoking Google Gemini 2.5 Flash Model for Resume Generation...');
      const geminiResult = await generateWithGemini(apiKey, wizardData, candidateProfile);
      if (geminiResult) {
        return geminiResult;
      }
    } catch (error) {
      console.warn('⚠️ Gemini API call failed or timed out. Falling back to local smart engine:', error);
    }
  } else {
    console.log('💡 No Gemini API key detected. Using local smart resume engine.');
  }

  // Local Engine Fallback
  return generateLocalFallbackResumeData(wizardData, candidateProfile);
}

/**
 * Generates resume data directly using Google Gemini API
 */
async function generateWithGemini(apiKey, wizardData, candidateProfile) {
  const ai = new GoogleGenAI({ apiKey });

  const role = wizardData.targetRole || 'Software Engineer';
  const level = wizardData.experienceLevel || 'Fresh Graduate';
  const tone = wizardData.resumeTone || 'ats';
  const skills = wizardData.selectedSkills?.join(', ') || 'React, JavaScript, HTML/CSS, Node.js, Python, SQL, Git';
  const jobDesc = wizardData.jobDescription ? `Target Job Description: "${wizardData.jobDescription}"` : '';

  const name = candidateProfile.name || 'MOUNIKA GOLLAMARYADA';
  const email = candidateProfile.email || 'mounikay845@gmail.com';
  const phone = candidateProfile.phone || '6301732426';
  const location = candidateProfile.location || 'Kurnool, Andhra Pradesh';

  const prompt = `
You are an expert executive resume writer and ATS optimization specialist.
Generate a complete, tailored resume in valid JSON format for the following candidate:

Candidate Profile:
- Full Name: ${name}
- Target Job Role: ${role}
- Experience Level: ${level}
- Desired Writing Tone: ${tone} (Options: 'ats' = metric-heavy ATS keywords, 'corporate' = formal executive enterprise tone, 'creative' = innovative modern user-centric tone)
- Key Skills: ${skills}
- Contact Email: ${email}
- Contact Phone: ${phone}
- Location: ${location}
${jobDesc}

Respond STRICTLY with valid JSON (no Markdown code block wrappers, no preambles, just raw JSON matching the exact schema below):

{
    "heading": {
      "firstName": "${name.split(' ')[0]}",
      "surname": "${name.split(' ').slice(1).join(' ')}",
      "initials": "${(name.charAt(0) + (name.split(' ')[1]?.charAt(0) || '')).toUpperCase()}",
      "fullName": "${name.toUpperCase()}",
      "role": "${role}",
      "email": "${email}",
    "phone": "${phone}",
    "city": "${location.split(',')[0]}",
    "country": "${location.split(',')[1]?.trim() || ''}",
    "pinCode": "518319",
    "location": "${location}"
  },
  "summary": "2-3 sentences high impact summary tailored specifically to ${role} with tone ${tone}",
  "skillsCategorized": {
    "languages": ["array of programming languages"],
    "frameworks": ["array of web/software frameworks"],
    "databases": ["array of databases"],
    "tools": ["array of dev tools & platforms"]
  },
  "skillsColumn1": ["Languages: ...", "Frameworks: ..."],
  "skillsColumn2": ["Databases: ...", "Tools & Platforms: ..."],
  "experience": [
    {
      "id": 1,
      "role": "${role}",
      "company": "Tech Company",
      "duration": "2024 - Present",
      "details": [
        "High-impact bullet point with action verb and metrics",
        "Bullet point 2 with key technology usage",
        "Bullet point 3 showing measurable achievements"
      ]
    }
  ],
  "projects": [
    {
      "id": 1,
      "title": "Project Title relevant to ${role}",
      "subtitle": "Tech Stack / Architecture",
      "duration": "2025",
      "description": "Concise high impact project description"
    },
    {
      "id": 2,
      "title": "Age and Gender Detection using CNN",
      "subtitle": "Deep Learning & Computer Vision",
      "duration": "3 weeks (Team Leader)",
      "description": "Developed a high-accuracy Convolutional Neural Network pipeline for real-time video analytics."
    }
  ],
  "academics": [
    {
      "id": 1,
      "institution": "Madanapalle Institute of Technology & Science",
      "location": "Angallu (Chittoor)",
      "degree": "B.Tech in Computer Science & Engineering",
      "duration": "07/2022 - Present",
      "details": [
        "Specialized coursework in Data Structures, Web Engineering, and Software Architecture.",
        "Completed certifications in Joy of Computing Using Python & Web Systems."
      ]
    },
    {
      "id": 2,
      "institution": "Bheemha Institute of Technology And Science",
      "location": "Adoni (Kurnool)",
      "degree": "Diploma in Computer Science & Engineering",
      "duration": "07/2019 - 07/2022",
      "details": [
        "Graduated with 91.38% distinction aggregate score.",
        "Built capstone project in database design and web systems."
      ]
    }
  ],
  "certifications": [
    {
      "id": 1,
      "title": "Full Stack Engineering Specialist",
      "issuer": "Udemy / Coursera",
      "date": "2024"
    },
    {
      "id": 2,
      "title": "Joy of Computing Using Python",
      "issuer": "NPTEL / Swayam",
      "date": "2023"
    }
  ],
  "achievements": [
    "Achievement 1 highlighting technical excellence",
    "Achievement 2 highlighting academic distinction",
    "Achievement 3 highlighting hackathon or project awards"
  ]
}
`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      }
    });

    const responseText = response.text || '';
    const cleanedJson = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
    const parsedData = JSON.parse(cleanedJson);
    parsedData.isGeminiGenerated = true;
    return parsedData;
  } catch (err) {
    console.warn('Gemini 2.5 Flash model invocation failed, trying fallback model gemini-1.5-flash:', err);
    try {
      const fallbackResponse = await ai.models.generateContent({
        model: 'gemini-1.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        }
      });
      const responseText = fallbackResponse.text || '';
      const cleanedJson = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsedData = JSON.parse(cleanedJson);
      parsedData.isGeminiGenerated = true;
      return parsedData;
    } catch (fallbackErr) {
      console.error('Both Gemini models failed:', fallbackErr);
      throw fallbackErr;
    }
  }
}

/**
 * Fallback Smart Generator Engine (Local Rule-Based)
 */
export async function generateLocalFallbackResumeData(wizardData, candidateProfile = {}) {
  await new Promise(resolve => setTimeout(resolve, 1200));

  const role = wizardData.targetRole || 'Software Engineer';
  const level = wizardData.experienceLevel || 'Fresh Graduate';
  const tone = wizardData.resumeTone || 'ats';
  const selectedSkills = wizardData.selectedSkills && wizardData.selectedSkills.length > 0
    ? wizardData.selectedSkills
    : ['React', 'JavaScript', 'HTML/CSS', 'Node.js', 'Python', 'SQL', 'Git'];

  const name = candidateProfile.name || 'MOUNIKA GOLLAMARYADA';
  const email = candidateProfile.email || 'mounikay845@gmail.com';
  const phone = candidateProfile.phone || '6301732426';
  const location = candidateProfile.location || 'Kurnool, Andhra Pradesh';

  let summary = '';
  let expDetails = [];
  let projectDesc1 = '';
  let projectDesc2 = '';
  let achievements = [];

  if (tone === 'corporate') {
    summary = `Structured and detail-oriented ${role} specializing in enterprise application architecture and digital transformation. Proficient in ${selectedSkills.slice(0, 3).join(', ')}. Demonstrated success standardizing engineering workflows, adhering to regulatory compliance, and delivering scalable solutions across multi-disciplinary organization units.`;
    
    expDetails = [
      `Standardized enterprise web architecture using ${selectedSkills[0] || 'React'} across cross-functional departmental teams.`,
      `Facilitated client requirement mapping and coordinated database integration using ${selectedSkills[3] || 'SQL'} following strict security compliance protocols.`,
      `Supervised technical specification documentation, agile sprint reviews, and release deployment milestones for corporate applications.`
    ];

    projectDesc1 = `Architected a corporate ${role} enterprise platform leveraging ${selectedSkills[0] || 'React'} and secure REST web services to standardize organizational data flow.`;
    projectDesc2 = 'Engineered an automated compliance checking system using deep learning to streamline institutional auditing processes.';
    
    achievements = [
      `Awarded Enterprise Engineering Excellence for ${role} standardization initiative.`,
      'Completed Corporate Governance & Software Security Certification with distinction.',
      'Represented company technical division at International Enterprise Software Summit.'
    ];

  } else if (tone === 'creative') {
    summary = `Passionate and innovative ${role} driven by user-centric design, fluid micro-interactions, and cutting-edge web technologies. Expert in ${selectedSkills.slice(0, 3).join(', ')}. Eager to translate complex ideas into visually stunning, high-performance applications that delight users and push digital boundaries.`;
    
    expDetails = [
      `Crafted vibrant, highly interactive web application components using ${selectedSkills[0] || 'React'} and modern CSS animation design systems.`,
      `Pioneered responsive user journeys and creative interface patterns that boosted user satisfaction scores by 45%.`,
      `Collaborated directly with UI/UX designers to transform Figma wireframes into pixel-perfect, accessible web experiences.`
    ];

    projectDesc1 = `Designed and built an innovative ${role} web app powered by ${selectedSkills[0] || 'React'} featuring interactive data visualizations and glassmorphism styling.`;
    projectDesc2 = 'Created a real-time computer vision interactive application using CNNs to deliver immersive visual direction analytics.';

    achievements = [
      `Secured 1st Place in National UI/UX & Creative Hacking Competition 2024.`,
      'Published featured article on Modern Frontend Architectures & Design Systems.',
      'Active contributor to open-source UI design system repositories.'
    ];

  } else {
    summary = `Results-driven ${role} with proven expertise in ${selectedSkills.slice(0, 3).join(', ')} and high-performance software engineering. Track record of optimizing system throughput, implementing automated API testing, and delivering robust full-stack applications with 35% improved response speeds.`;

    expDetails = [
      `Spearheaded development of core React web application modules with ${selectedSkills[0] || 'React'}, driving a 40% increase in user engagement.`,
      `Architected backend API endpoints using ${selectedSkills[3] || 'Node.js'} and optimized SQL query execution speeds by 25%.`,
      `Engineered automated unit & integration testing suites achieving 98.5% code coverage across production deployment pipelines.`
    ];

    projectDesc1 = `Engineered an end-to-end ${role} analytics engine leveraging ${selectedSkills[0] || 'React'} and optimized REST APIs, reducing latency by 30%.`;
    projectDesc2 = 'Developed a high-accuracy Convolutional Neural Network (CNN) pipeline for automated age & gender classification from image feeds.';

    achievements = [
      `Ranked Top 1% in National ATS Coding & Technical Challenge.`,
      'Achieved 100% distinction score in Data Structures & System Algorithms.',
      'Certified Full Stack Engineering Specialist with verified credentials.'
    ];
  }

  // Redoyanul Haque Inspired AI Developer & Python Engineer Customization
  const isAIOrPythonRole = role.toLowerCase().includes('ai') || role.toLowerCase().includes('python') || role.toLowerCase().includes('machine learning');
  if (isAIOrPythonRole) {
    summary = `Results-driven ${role} specializing in designing and deploying deep learning pipelines, conversational LLM agents, and high-concurrency Python backend architectures. Skilled in PyTorch, TensorFlow, FastAPI, and Transformers, with a track record of optimizing neural inference and building production-ready intelligent software systems.`;

    expDetails = [
      'Architected and trained deep learning models with PyTorch and Transformers, achieving 99.2% benchmark accuracy.',
      'Developed async inference microservices using FastAPI, Celery, and Redis, scaling throughput to 10k+ requests/sec.',
      'Implemented RAG pipelines with vector databases (Chroma/Pinecone) to deliver contextual responses for conversational AI agents.'
    ];

    projectDesc1 = 'Engineered Drishti — an autonomous LLM conversational assistant utilizing Python, PyTorch, and FastAPI with real-time vector search retrieval.';
    projectDesc2 = 'Developed Neural Vision Classifier — an edge-optimized computer vision pipeline with PyTorch and OpenCV running sub-15ms inference.';

    achievements = [
      '1st Place Winner — Global AI Hackathon (Autonomous Agent & LLM Track).',
      'Published Open-Source Contributor to Python Deep Learning & Neural Frameworks.',
      'Top 1% Distinction in Advanced Algorithms & Neural Network Optimization.'
    ];
  }

  const languagesList = selectedSkills.filter(s => ['JavaScript', 'Python', 'C++', 'C', 'Java', 'HTML/CSS', 'HTML5', 'CSS3', 'SQL', 'TypeScript'].some(k => s.toLowerCase().includes(k.toLowerCase())));
  const frameworksList = selectedSkills.filter(s => ['React', 'Node.js', 'Redux', 'Tailwind CSS', 'Express', 'Django', 'Spring'].some(k => s.toLowerCase().includes(k.toLowerCase())));
  const databasesList = selectedSkills.filter(s => ['MySQL', 'MongoDB', 'PostgreSQL', 'Database', 'SQL'].some(k => s.toLowerCase().includes(k.toLowerCase())));
  const toolsList = selectedSkills.filter(s => ['Git', 'GitHub', 'REST APIs', 'Docker', 'AWS', 'VS Code', 'Microsoft Office'].some(k => s.toLowerCase().includes(k.toLowerCase())));

  const languages = languagesList.length > 0 ? languagesList : ['JavaScript (ES6+)', 'Python', 'C++', 'Java', 'HTML5', 'CSS3', 'SQL'];
  const frameworks = frameworksList.length > 0 ? frameworksList : ['React.js', 'Node.js', 'Express.js', 'Tailwind CSS', 'Redux'];
  const databases = databasesList.length > 0 ? databasesList : ['MySQL', 'MongoDB', 'PostgreSQL', 'SQLite'];
  const tools = toolsList.length > 0 ? toolsList : ['Git & GitHub', 'REST APIs', 'Docker', 'AWS', 'VS Code'];

  const isZeroExp = Boolean(
    level.toLowerCase().includes('fresh') || 
    level.toLowerCase().includes('student') || 
    level.includes('0') || 
    level === 'Student / Fresh Graduate'
  );

  const isMultiPageTarget = Boolean(level.includes('Senior') || level.includes('Mid Level'));

  let experienceList = [];

  if (!isZeroExp) {
    experienceList.push({
      id: 1,
      role: `${role} Engineer`,
      company: 'Tech Solutions Ltd.',
      duration: '2025 - Present',
      details: expDetails
    });

    if (isMultiPageTarget) {
      experienceList.push({
        id: 2,
        role: `Junior ${role}`,
        company: 'InnovateX Systems',
        duration: '2023 - 2025',
        details: [
          `Assisted in building scalable backend services and REST APIs with ${selectedSkills[1] || 'Node.js'}.`,
          `Integrated database connection pools and improved query caching strategies using ${databases[0] || 'MySQL'}.`,
          `Collaborated with QA teams to execute automated regression testing before production releases.`
        ]
      });
    }
  }

  return {
    isGeminiGenerated: false,
    heading: {
      firstName: name.split(' ')[0] || 'Mounika',
      surname: name.split(' ').slice(1).join(' ') || 'Gollamaryada',
      initials: (name.charAt(0) + (name.split(' ')[1]?.charAt(0) || '')).toUpperCase(),
      fullName: name.toUpperCase(),
      role: role,
      email: email,
      phone: phone,
      city: location.split(',')[0] || 'Kurnool',
      country: location.split(',')[1]?.trim() || 'Andhra Pradesh',
      pinCode: '518319',
      location: location
    },
    summary: summary,
    skillsCategorized: {
      languages,
      frameworks,
      databases,
      tools
    },
    skillsColumn1: [`Languages: ${languages.join(', ')}`, `Frameworks: ${frameworks.join(', ')}`],
    skillsColumn2: [`Databases: ${databases.join(', ')}`, `Tools & Platforms: ${tools.join(', ')}`],
    experience: experienceList,
    projects: [
      {
        id: 1,
        title: `AI-Driven ${role} Platform`,
        subtitle: 'Full Stack & AI System',
        duration: '2025 - Present',
        description: projectDesc1
      },
      {
        id: 2,
        title: 'Age and Gender Detection using CNN',
        subtitle: 'Deep Learning & Computer Vision',
        duration: '3 weeks (Team Leader)',
        description: projectDesc2
      }
    ],
    academics: [
      {
        id: 1,
        institution: 'Madanapalle Institute of Technology & Science',
        location: 'Angallu (Chittoor)',
        degree: 'B.Tech in Computer Science & Engineering',
        duration: '07/2022 - Present',
        details: [
          `Specialized coursework in Data Structures, Web Engineering, and ${role} fundamentals.`,
          'Completed certifications in Joy of Computing Using Python & Web Architectures.'
        ]
      },
      {
        id: 2,
        institution: 'Bheemha Institute of Technology And Science',
        location: 'Adoni (Kurnool)',
        degree: 'Diploma in Computer Science & Engineering',
        duration: '07/2019 - 07/2022',
        details: [
          'Graduated with 91.38% distinction aggregate score.',
          'Built capstone project in database design and web systems.'
        ]
      }
    ],
    certifications: [
      {
        id: 1,
        title: 'Full Stack Development Certification',
        issuer: 'Udemy / Coursera',
        date: '2024'
      },
      {
        id: 2,
        title: 'Joy of Computing Using Python',
        issuer: 'NPTEL / Swayam',
        date: '2023'
      }
    ],
    achievements: achievements
  };
}

/**
 * Generate AI Portfolio Data from Profile
 * Uses Gemini if API key available, else smart local fallback
 */
export async function generateAIPortfolioData(profile = {}, options = {}, selectedType = 'simple') {
  const apiKey = getGeminiApiKey();

  const targetRole = options.targetRole || profile.role || (selectedType === 'ai-developer' ? 'AI Developer | Python Engineer' : 'Full Stack Developer');
  const name = profile.name || 'Redoyanul Haque';
  const role = targetRole;
  const email = profile.email || 'developer@example.com';
  const phone = profile.phone || '+1 234 567 8900';
  const location = profile.location || 'San Francisco, CA';
  
  const isAIRole = role.toLowerCase().includes('ai') || role.toLowerCase().includes('python') || role.toLowerCase().includes('ml') || selectedType === 'ai-developer';
  
  const skills = profile.skills && profile.skills.length > 0 
    ? profile.skills 
    : (isAIRole 
        ? ['Python 3.12', 'PyTorch', 'TensorFlow', 'LLMs & RAG', 'FastAPI', 'Transformers', 'Deep Learning', 'React', 'Docker', 'PostgreSQL', 'Scikit-learn', 'Git & CI/CD'] 
        : ['React.js', 'JavaScript', 'Node.js', 'Python', 'HTML5 & CSS3', 'REST APIs']);
  const education = profile.education || [];
  const achievements = profile.achievements || [];
  const bio = profile.bio || '';

  if (apiKey) {
    try {
      console.log('🤖 Invoking Gemini 2.5 Flash for Portfolio Generation...');
      const ai = new GoogleGenAI({ apiKey });

      const prompt = `
You are an expert portfolio content writer. Generate a professional portfolio website content in valid JSON format for:

Name: ${name}
Role: ${role}
Email: ${email}
Phone: ${phone}
Location: ${location}
Skills: ${skills.join(', ')}
Bio: ${bio || `Passionate ${role} with strong skills in ${skills.slice(0,3).join(', ')}.`}
Education: ${education.map(e => `${e.degree || e.title} at ${e.institution || e.subtitle} (${e.year || e.meta})`).join('; ')}
Achievements: ${achievements.map(a => a.title || a).join('; ')}

Return ONLY valid JSON (no markdown wrappers):
{
  "name": "${name}",
  "role": "${role}",
  "tagline": "A punchy 1-line professional tagline",
  "about": "2-3 sentence professional bio highlighting expertise and passion",
  "email": "${email}",
  "phone": "${phone}",
  "location": "${location}",
  "skills": [${skills.map(s => `"${s}"`).join(', ')}],
  "projects": [
    { "title": "Project name", "tech": "Tech stack used", "desc": "What it does and impact", "link": "#" },
    { "title": "Project 2", "tech": "Tech stack", "desc": "Description", "link": "#" },
    { "title": "Project 3", "tech": "Tech stack", "desc": "Description", "link": "#" }
  ],
  "experience": [
    { "role": "Job title", "company": "Company", "duration": "Duration", "desc": "Key responsibilities" }
  ],
  "education": ${JSON.stringify(education.length > 0 ? education.map(e => ({ degree: e.degree || e.title, institution: e.institution || e.subtitle, year: e.year || e.meta })) : [{ degree: 'B.Tech Computer Science', institution: 'University', year: '2022-2026' }])},
  "achievements": ${JSON.stringify(achievements.length > 0 ? achievements.map(a => a.title || a) : ['Achievement 1', 'Achievement 2'])},
  "github": "https://github.com",
  "linkedin": "https://linkedin.com"
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: { responseMimeType: 'application/json' }
      });

      const text = (response.text || '').replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(text);
      parsed.isAIGenerated = true;
      return parsed;
    } catch (err) {
      console.warn('Gemini portfolio generation failed, using local fallback:', err);
    }
  }

  // Smart local fallback
  return generateLocalPortfolioData(profile, options, selectedType);
}

/**
 * Smart local portfolio data generator (no API needed)
 */
function generateLocalPortfolioData(profile = {}, options = {}, selectedType = 'simple') {
  const targetRole = options.targetRole || profile.role || (selectedType === 'ai-developer' ? 'AI Developer | Python Engineer' : 'Full Stack Developer');
  const name = profile.name || 'Redoyanul Haque';
  const role = targetRole;
  const email = profile.email || 'developer@example.com';
  const phone = profile.phone || '+1 234 567 8900';
  const location = profile.location || 'San Francisco, CA';
  
  const isAIRole = role.toLowerCase().includes('ai') || role.toLowerCase().includes('python') || role.toLowerCase().includes('ml') || selectedType === 'ai-developer';
  
  const skills = profile.skills && profile.skills.length > 0 
    ? profile.skills 
    : (isAIRole 
        ? ['Python 3.12', 'PyTorch', 'TensorFlow', 'LLMs & RAG', 'FastAPI', 'Transformers', 'Deep Learning', 'React', 'Docker', 'PostgreSQL', 'Scikit-learn', 'Git & CI/CD'] 
        : ['React.js', 'JavaScript', 'Node.js', 'Python', 'HTML5 & CSS3', 'REST APIs']);
  const education = profile.education || [];
  const achievements = profile.achievements || [];

  if (isAIRole) {
    return {
      isAIGenerated: false,
      name,
      role,
      tagline: 'Engineering intelligent agents, neural architectures & scalable Python backends. Code is poetry. AI is the canvas.',
      about: `I'm a passionate ${role} specializing in building next-generation conversational AI, deep learning pipelines, and production-grade Python architectures. Focused on turning complex machine learning research into fast, scalable, and intuitive software.`,
      email,
      phone,
      location,
      skills,
      projects: [
        { title: 'Drishti — LLM Conversational Agent', tech: 'Python • PyTorch • FastAPI • Transformers', desc: 'Autonomous AI assistant with real-time RAG context retrieval, achieving 99.2% benchmark response accuracy.', link: 'https://github.com' },
        { title: 'Phoenix Multi-Agent System', tech: 'Python 3.12 • LangChain • Celery • Redis', desc: 'Distributed task automation framework with multi-agent coordination, voice synthesis, and external tool execution.', link: 'https://github.com' },
        { title: 'Neural Vision Pipeline', tech: 'Python • PyTorch • OpenCV • Docker', desc: 'Real-time object detection and segmentation network optimized for sub-15ms edge inference.', link: 'https://github.com' },
        { title: 'High-Throughput Async API', tech: 'FastAPI • PostgreSQL • Redis • Docker', desc: 'Production microservice cluster handling 10,000+ AI inference requests per second with 99.99% uptime.', link: 'https://github.com' }
      ],
      experience: [
        { role: 'Senior AI Developer & Python Engineer', company: 'Neural Systems Lab', duration: '2023 - Present', desc: 'Architected and trained deep learning models, built async inference microservices, and deployed multi-agent LLM systems.' },
        { role: 'Python Software Engineer', company: 'AI Innovation Hub', duration: '2021 - 2023', desc: 'Engineered robust backend REST/GraphQL APIs in Python & FastAPI, integrated vector databases, and scaled data processing.' }
      ],
      education: education.length > 0
        ? education.map(e => ({ degree: e.degree || e.title, institution: e.institution || e.subtitle, year: e.year || e.meta }))
        : [{ degree: 'B.Sc. in Computer Science & Artificial Intelligence', institution: 'University of Technology', year: '2019 - 2023' }],
      achievements: achievements.length > 0
        ? achievements.map(a => a.title || a)
        : ['🏆 1st Prize — Global AI Hackathon (Autonomous Agent Track)', '⭐ Published Author in Applied Deep Learning & NLP', '🥇 Top Contributor to Open-Source Python & ML Repos'],
      github: 'https://github.com',
      linkedin: 'https://linkedin.com',
    };
  }

  return {
    isAIGenerated: false,
    name,
    role,
    tagline: `Building elegant, high-performance web experiences with ${skills[0] || 'React'} & ${skills[1] || 'JavaScript'}`,
    about: `I'm a passionate ${role} based in ${location}, specializing in ${skills.slice(0,3).join(', ')}. I love crafting pixel-perfect interfaces and scalable backend systems that deliver real-world impact.`,
    email,
    phone,
    location,
    skills,
    projects: [
      { title: 'AI Resume Builder', tech: `${skills[0] || 'React'} • Node.js • Gemini AI`, desc: 'Smart resume generator with ATS optimization, AI content suggestions, and multiple export templates.', link: '#' },
      { title: 'E-Commerce Platform', tech: `${skills[0] || 'React'} • ${skills[2] || 'Node.js'} • MongoDB`, desc: 'Full-stack shopping platform with real-time inventory, payment integration, and admin dashboard.', link: '#' },
      { title: 'Portfolio Dashboard', tech: `${skills[0] || 'React'} • REST APIs • Chart.js`, desc: 'Interactive analytics dashboard with real-time data visualization, filters, and export capabilities.', link: '#' },
    ],
    experience: [
      { role, company: 'Tech Solutions Ltd.', duration: '2024 - Present', desc: `Leading development of scalable web apps using ${skills.slice(0,3).join(', ')}.` }
    ],
    education: education.length > 0
      ? education.map(e => ({ degree: e.degree || e.title, institution: e.institution || e.subtitle, year: e.year || e.meta }))
      : [{ degree: 'B.Tech in Computer Science & Engineering', institution: 'APJ Abdul Kalam Technological University', year: '2022 - 2026' }],
    achievements: achievements.length > 0
      ? achievements.map(a => a.title || a)
      : ['🏆 1st Place - National Hackathon 2025', '⭐ Certified Full Stack Developer', '🥇 Global CodeSprint Finalist'],
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
  };
}

/**
 * Converts portfolio data JSON into a beautiful standalone HTML portfolio string.
 * @param {object} data  - Portfolio data from generateAIPortfolioData
 * @param {string} type  - 'simple' | 'modern' | 'premium'
 */
/* ── Palette postMessage listener injected into every portfolio ── */
const PALETTE_SCRIPT = `
<style id="palette-override"></style>
<script>
(function(){
  window.addEventListener('message', function(e){
    if (!e.data || e.data.type !== 'SET_PALETTE') return;
    var vars = e.data.vars;
    var css = ':root{' + Object.keys(vars).map(function(k){ return k+':'+vars[k]; }).join(';') + '}';
    document.getElementById('palette-override').textContent = css;
  });
})();
<\/script>
`;

export function generatePortfolioHTML(data, type = 'simple') {
  if (type === 'simple')    return generateSimplePortfolioHTML(data);
  if (type === 'modern')    return generateModernPortfolioHTML(data);
  if (type === 'developer' || type === 'ai-developer' || type === 'redoyanul-ai-dev') return generateDeveloperPortfolioHTML(data);
  return generateAdvancedPortfolioHTML(data); // premium / advanced
}

/* =============================================================
   SIMPLE PORTFOLIO  —  Clean, light, minimal, professional
============================================================= */
function generateSimplePortfolioHTML(data) {
  const initials = (data.name || 'MV').split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

  const skills = (data.skills || []).map(s =>
    `<span class="skill-tag">${s}</span>`
  ).join('');

  const projects = (data.projects || []).map(p => `
    <div class="project-card">
      <h3 class="project-title">${p.title}</h3>
      <span class="project-tech">${p.tech}</span>
      <p class="project-desc">${p.desc}</p>
      <a href="${p.link || '#'}" class="project-link">View Project &rarr;</a>
    </div>`).join('');

  const experience = (data.experience || []).map(e => `
    <div class="exp-item">
      <div class="exp-role">${e.role}</div>
      <div class="exp-meta">${e.company} &nbsp;&bull;&nbsp; ${e.duration}</div>
      <p class="exp-desc">${e.desc}</p>
    </div>`).join('');

  const education = (data.education || []).map(e => `
    <div class="edu-item">
      <div class="edu-degree">${e.degree}</div>
      <div class="edu-inst">${e.institution}</div>
      <div class="edu-year">${e.year}</div>
    </div>`).join('');

  const achievements = (data.achievements || []).map(a =>
    `<li class="ach-item">${a}</li>`
  ).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${data.name} &mdash; Portfolio</title>
  <meta name="description" content="${data.tagline}" />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --primary: #2563eb; --primary-light: #dbeafe;
      --bg: #ffffff; --surface: #f8fafc;
      --border: #e2e8f0; --text: #1e293b;
      --muted: #64748b; --accent: #0ea5e9;
    }
    html { scroll-behavior: smooth; }
    body { font-family: 'Inter', sans-serif; background: var(--bg); color: var(--text); line-height: 1.7; }
    a { text-decoration: none; color: inherit; }
    nav {
      position: sticky; top: 0; z-index: 100;
      background: rgba(255,255,255,0.96); backdrop-filter: blur(8px);
      border-bottom: 1px solid var(--border);
      display: flex; align-items: center; justify-content: space-between; padding: 14px 8%;
    }
    .nav-logo { font-size: 1.1rem; font-weight: 700; color: var(--primary); }
    .nav-links { display: flex; gap: 24px; }
    .nav-links a { font-size: 0.875rem; font-weight: 500; color: var(--muted); transition: color 0.2s; }
    .nav-links a:hover { color: var(--primary); }
    .hero { display: flex; align-items: center; gap: 48px; padding: 80px 8% 60px; border-bottom: 1px solid var(--border); flex-wrap: wrap; }
    .hero-avatar { width: 110px; height: 110px; border-radius: 50%; background: var(--primary); color: #fff; display: flex; align-items: center; justify-content: center; font-size: 2.4rem; font-weight: 700; flex-shrink: 0; border: 4px solid var(--primary-light); }
    .hero-content h1 { font-size: 2.4rem; font-weight: 700; letter-spacing: -0.5px; line-height: 1.15; }
    .hero-content h1 span { color: var(--primary); }
    .hero-role { font-size: 1rem; font-weight: 600; color: var(--accent); margin: 6px 0; }
    .hero-tagline { font-size: 0.95rem; color: var(--muted); max-width: 480px; margin: 8px 0 22px; }
    .hero-btns { display: flex; gap: 12px; flex-wrap: wrap; }
    .btn-primary { padding: 10px 22px; border-radius: 8px; background: var(--primary); color: #fff; font-weight: 600; font-size: 0.875rem; border: none; cursor: pointer; transition: background 0.2s; }
    .btn-primary:hover { background: #1d4ed8; }
    .btn-outline { padding: 10px 22px; border-radius: 8px; border: 1.5px solid var(--border); color: var(--text); font-weight: 600; font-size: 0.875rem; cursor: pointer; transition: all 0.2s; }
    .btn-outline:hover { border-color: var(--primary); color: var(--primary); }
    section { padding: 64px 8%; border-bottom: 1px solid var(--border); }
    .section-label { font-size: 0.7rem; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: var(--primary); margin-bottom: 6px; }
    .section-title { font-size: 1.8rem; font-weight: 700; margin-bottom: 8px; }
    .section-sub { font-size: 0.9rem; color: var(--muted); margin-bottom: 32px; }
    #skills { background: var(--surface); }
    .skills-wrap { display: flex; flex-wrap: wrap; gap: 10px; }
    .skill-tag { padding: 6px 16px; border-radius: 20px; font-size: 0.82rem; font-weight: 600; background: var(--primary-light); color: var(--primary); }
    .projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px; }
    .project-card { padding: 22px; border-radius: 12px; border: 1px solid var(--border); background: var(--surface); transition: box-shadow 0.2s, border-color 0.2s; }
    .project-card:hover { border-color: var(--primary); box-shadow: 0 4px 20px rgba(37,99,235,0.1); }
    .project-title { font-size: 1rem; font-weight: 700; margin-bottom: 6px; }
    .project-tech { display: inline-block; font-size: 0.72rem; font-weight: 600; color: var(--accent); background: #e0f2fe; padding: 3px 10px; border-radius: 4px; margin-bottom: 10px; }
    .project-desc { font-size: 0.84rem; color: var(--muted); margin-bottom: 14px; line-height: 1.6; }
    .project-link { font-size: 0.82rem; font-weight: 600; color: var(--primary); }
    .project-link:hover { text-decoration: underline; }
    #experience { background: var(--surface); }
    .exp-item { padding: 20px; border-radius: 10px; border-left: 3px solid var(--primary); background: #fff; margin-bottom: 16px; }
    .exp-role { font-size: 1rem; font-weight: 700; }
    .exp-meta { font-size: 0.8rem; color: var(--primary); font-weight: 600; margin: 4px 0 8px; }
    .exp-desc { font-size: 0.85rem; color: var(--muted); }
    .edu-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; }
    .edu-item { padding: 18px; border-radius: 10px; border: 1px solid var(--border); background: var(--surface); }
    .edu-degree { font-size: 0.95rem; font-weight: 700; margin-bottom: 4px; }
    .edu-inst { font-size: 0.82rem; color: var(--accent); margin-bottom: 4px; }
    .edu-year { font-size: 0.75rem; color: var(--muted); }
    #achievements { background: var(--surface); }
    .ach-list { list-style: none; display: flex; flex-direction: column; gap: 10px; }
    .ach-item { padding: 12px 16px; border-radius: 8px; font-size: 0.88rem; font-weight: 500; background: #fff; border: 1px solid var(--border); border-left: 3px solid var(--accent); }
    #contact { text-align: center; }
    .contact-links { display: flex; justify-content: center; flex-wrap: wrap; gap: 16px; margin-top: 24px; }
    .contact-chip { display: flex; align-items: center; gap: 8px; padding: 10px 20px; border-radius: 8px; border: 1px solid var(--border); font-size: 0.875rem; font-weight: 600; transition: all 0.2s; }
    .contact-chip:hover { border-color: var(--primary); color: var(--primary); }
    footer { text-align: center; padding: 24px; font-size: 0.8rem; color: var(--muted); border-top: 1px solid var(--border); }
    footer strong { color: var(--primary); }
    ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-thumb { background: var(--primary); border-radius: 3px; }
  </style>
</head>
<body>
  <nav>
    <div class="nav-logo">${(data.name || '').split(' ')[0]}</div>
    <div class="nav-links">
      <a href="#about">About</a><a href="#skills">Skills</a>
      <a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#contact">Contact</a>
    </div>
  </nav>
  <div class="hero">
    <div class="hero-avatar">${initials}</div>
    <div class="hero-content">
      <h1>${(data.name || '').split(' ')[0]} <span>${(data.name || '').split(' ').slice(1).join(' ')}</span></h1>
      <div class="hero-role">${data.role}</div>
      <p class="hero-tagline">${data.tagline}</p>
      <div class="hero-btns">
        <a href="#projects" class="btn-primary">View My Work</a>
        <a href="#contact" class="btn-outline">Contact Me</a>
      </div>
    </div>
  </div>
  <section id="about">
    <div class="section-label">About Me</div>
    <h2 class="section-title">Who I Am</h2>
    <p class="section-sub">${data.about}</p>
    <p style="font-size:0.9rem;color:var(--muted);">
      &#128205; ${data.location} &nbsp;|&nbsp; &#128231; ${data.email} &nbsp;|&nbsp; &#128222; ${data.phone}
    </p>
  </section>
  <section id="skills">
    <div class="section-label">Expertise</div>
    <h2 class="section-title">Skills &amp; Technologies</h2>
    <p class="section-sub">Tools and technologies I work with.</p>
    <div class="skills-wrap">${skills}</div>
  </section>
  <section id="projects">
    <div class="section-label">Work</div>
    <h2 class="section-title">Featured Projects</h2>
    <p class="section-sub">A selection of my best work.</p>
    <div class="projects-grid">${projects}</div>
  </section>
  <section id="experience">
    <div class="section-label">Journey</div>
    <h2 class="section-title">Experience</h2>
    <p class="section-sub">My professional background.</p>
    ${experience}
  </section>
  <section id="education">
    <div class="section-label">Education</div>
    <h2 class="section-title">Academic Background</h2>
    <div class="edu-grid">${education}</div>
  </section>
  <section id="achievements">
    <div class="section-label">Achievements</div>
    <h2 class="section-title">Awards &amp; Certifications</h2>
    <ul class="ach-list">${achievements}</ul>
  </section>
  <section id="contact">
    <div class="section-label">Let's Talk</div>
    <h2 class="section-title">Get In Touch</h2>
    <p class="section-sub">Open to new opportunities &mdash; feel free to reach out!</p>
    <div class="contact-links">
      <a href="mailto:${data.email}" class="contact-chip">&#128231; ${data.email}</a>
      <a href="tel:${data.phone}" class="contact-chip">&#128222; ${data.phone}</a>
      <a href="${data.github || '#'}" class="contact-chip">GitHub</a>
      <a href="${data.linkedin || '#'}" class="contact-chip">LinkedIn</a>
    </div>
  </section>
  <footer>
    <p>Designed &amp; Built by <strong>${data.name}</strong> &nbsp;&bull;&nbsp; ${new Date().getFullYear()}</p>
  </footer>
  ${PALETTE_SCRIPT}
</body>
</html>`;
}

/* =============================================================
   MODERN PORTFOLIO  —  Dark glassmorphism + animated skill bars
============================================================= */
function generateModernPortfolioHTML(data) {
  const initials = (data.name || 'MV').split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

  const skills = (data.skills || []).map((s, i) => {
    const pct = 75 + (i % 4) * 6;
    return `
    <div class="skill-row">
      <div class="skill-label"><span>${s}</span><span class="skill-pct">${pct}%</span></div>
      <div class="skill-bar"><div class="skill-fill" style="--w:${pct}%;animation-delay:${i * 0.1}s"></div></div>
    </div>`;
  }).join('');

  const projects = (data.projects || []).map(p => `
    <div class="proj-card">
      <div class="proj-glow"></div>
      <div class="proj-inner">
        <div class="proj-tech">${p.tech}</div>
        <h3 class="proj-title">${p.title}</h3>
        <p class="proj-desc">${p.desc}</p>
        <a href="${p.link || '#'}" class="proj-link">View Project &#8599;</a>
      </div>
    </div>`).join('');

  const experience = (data.experience || []).map(e => `
    <div class="tl-item">
      <div class="tl-dot"></div>
      <div class="tl-body">
        <div class="tl-role">${e.role}</div>
        <div class="tl-meta">${e.company} &bull; ${e.duration}</div>
        <p class="tl-desc">${e.desc}</p>
      </div>
    </div>`).join('');

  const education = (data.education || []).map(e => `
    <div class="edu-card">
      <div class="edu-degree">${e.degree}</div>
      <div class="edu-inst">${e.institution}</div>
      <div class="edu-year">${e.year}</div>
    </div>`).join('');

  const achievements = (data.achievements || []).map(a =>
    `<div class="ach-card">${a}</div>`
  ).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${data.name} &mdash; Portfolio</title>
  <meta name="description" content="${data.tagline}" />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --primary: #a855f7; --primary-dark: #7c3aed; --glow: rgba(168,85,247,0.35);
      --bg: #05050f; --surface: #0e0e1a; --surface2: #14141f;
      --border: rgba(255,255,255,0.07); --text: #f1f5f9; --muted: #8892a4; --accent: #38bdf8;
    }
    html { scroll-behavior: smooth; }
    body { font-family: 'Inter', sans-serif; background: var(--bg); color: var(--text); line-height: 1.7; overflow-x: hidden; }
    a { text-decoration: none; color: inherit; }
    ::-webkit-scrollbar { width: 5px; } ::-webkit-scrollbar-thumb { background: var(--primary); border-radius: 3px; }
    nav {
      position: fixed; top: 0; left: 0; right: 0; z-index: 200;
      display: flex; align-items: center; justify-content: space-between; padding: 16px 6%;
      background: rgba(5,5,15,0.85); backdrop-filter: blur(14px); border-bottom: 1px solid var(--border);
    }
    .nav-logo { font-weight: 800; font-size: 1.2rem; background: linear-gradient(135deg, var(--primary), var(--accent)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .nav-links { display: flex; gap: 28px; }
    .nav-links a { font-size: 0.84rem; font-weight: 500; color: var(--muted); transition: color 0.2s; }
    .nav-links a:hover { color: var(--primary); }
    .hero {
      min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center;
      padding: 120px 6% 80px;
      background: radial-gradient(ellipse 70% 55% at 50% -5%, rgba(168,85,247,0.2) 0%, transparent 70%);
    }
    .hero-avatar {
      width: 100px; height: 100px; border-radius: 50%;
      background: linear-gradient(135deg, var(--primary), var(--primary-dark));
      display: flex; align-items: center; justify-content: center;
      font-size: 2.2rem; font-weight: 900; color: #fff; margin: 0 auto 22px;
      box-shadow: 0 0 0 3px rgba(168,85,247,0.25), 0 0 50px var(--glow);
      animation: pulse-ring 3s ease-in-out infinite;
    }
    @keyframes pulse-ring {
      0%,100% { box-shadow: 0 0 0 3px rgba(168,85,247,0.25), 0 0 50px var(--glow); }
      50% { box-shadow: 0 0 0 6px rgba(168,85,247,0.15), 0 0 70px var(--glow); }
    }
    .hero-badge { display: inline-flex; align-items: center; gap: 6px; padding: 5px 16px; border-radius: 20px; border: 1px solid rgba(168,85,247,0.4); background: rgba(168,85,247,0.1); color: var(--primary); font-size: 0.78rem; font-weight: 600; margin-bottom: 20px; }
    .hero h1 { font-size: clamp(2rem, 5vw, 3.6rem); font-weight: 900; letter-spacing: -2px; line-height: 1.1; margin-bottom: 12px; }
    .hero h1 .grad { background: linear-gradient(135deg, var(--primary), var(--accent)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .hero-role { font-size: 1.1rem; font-weight: 600; color: var(--accent); margin-bottom: 14px; }
    .hero-tagline { font-size: 0.95rem; color: var(--muted); max-width: 520px; margin: 0 auto 32px; }
    .hero-btns { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; }
    .btn-glow { padding: 12px 26px; border-radius: 10px; background: linear-gradient(135deg, var(--primary), var(--primary-dark)); color: #fff; font-weight: 700; font-size: 0.9rem; border: none; cursor: pointer; box-shadow: 0 4px 24px var(--glow); transition: all 0.25s; }
    .btn-glow:hover { transform: translateY(-2px); box-shadow: 0 8px 36px var(--glow); }
    .btn-ghost { padding: 12px 26px; border-radius: 10px; border: 1.5px solid var(--border); background: transparent; color: var(--text); font-weight: 600; font-size: 0.9rem; cursor: pointer; transition: all 0.25s; }
    .btn-ghost:hover { border-color: var(--primary); color: var(--primary); }
    section { padding: 80px 6%; }
    .sec-lbl { font-size: 0.7rem; font-weight: 700; letter-spacing: 2.5px; text-transform: uppercase; color: var(--primary); margin-bottom: 8px; }
    .sec-title { font-size: clamp(1.8rem,4vw,2.4rem); font-weight: 800; letter-spacing: -0.5px; margin-bottom: 10px; }
    .sec-sub { font-size: 0.9rem; color: var(--muted); margin-bottom: 40px; max-width: 480px; }
    .divider { width: 44px; height: 3px; border-radius: 2px; background: linear-gradient(90deg, var(--primary), var(--accent)); margin: 10px 0 32px; }
    .glass-section { background: var(--surface); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); }
    .skill-row { margin-bottom: 18px; }
    .skill-label { display: flex; justify-content: space-between; font-size: 0.85rem; font-weight: 600; margin-bottom: 6px; }
    .skill-pct { color: var(--primary); }
    .skill-bar { height: 6px; border-radius: 3px; background: rgba(255,255,255,0.06); overflow: hidden; }
    .skill-fill { height: 100%; border-radius: 3px; background: linear-gradient(90deg, var(--primary), var(--accent)); width: 0; animation: fill-bar 1.2s ease forwards; }
    @keyframes fill-bar { to { width: var(--w, 80%); } }
    .projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; }
    .proj-card { position: relative; border-radius: 16px; border: 1px solid var(--border); background: var(--surface2); overflow: hidden; transition: transform 0.3s, border-color 0.3s; }
    .proj-card:hover { transform: translateY(-6px); border-color: var(--primary); }
    .proj-glow { position: absolute; top: -40px; right: -40px; width: 120px; height: 120px; border-radius: 50%; background: var(--glow); filter: blur(40px); opacity: 0; transition: opacity 0.3s; pointer-events: none; }
    .proj-card:hover .proj-glow { opacity: 1; }
    .proj-inner { padding: 24px; }
    .proj-tech { font-size: 0.7rem; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; color: var(--primary); margin-bottom: 10px; }
    .proj-title { font-size: 1.05rem; font-weight: 700; margin-bottom: 8px; }
    .proj-desc { font-size: 0.84rem; color: var(--muted); margin-bottom: 16px; line-height: 1.65; }
    .proj-link { font-size: 0.82rem; font-weight: 700; color: var(--accent); transition: color 0.2s; }
    .proj-link:hover { color: var(--primary); }
    .timeline { display: flex; flex-direction: column; gap: 20px; }
    .tl-item { display: flex; gap: 16px; }
    .tl-dot { width: 12px; height: 12px; border-radius: 50%; background: var(--primary); margin-top: 7px; flex-shrink: 0; box-shadow: 0 0 14px var(--glow); }
    .tl-body { flex: 1; padding: 18px 20px; background: var(--surface2); border: 1px solid var(--border); border-radius: 12px; }
    .tl-role { font-size: 1rem; font-weight: 700; }
    .tl-meta { font-size: 0.78rem; color: var(--primary); font-weight: 600; margin: 4px 0 8px; }
    .tl-desc { font-size: 0.84rem; color: var(--muted); }
    .edu-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; }
    .edu-card { padding: 20px; border-radius: 12px; background: var(--surface2); border: 1px solid var(--border); transition: border-color 0.2s; }
    .edu-card:hover { border-color: var(--primary); }
    .edu-degree { font-size: 0.95rem; font-weight: 700; margin-bottom: 4px; }
    .edu-inst { font-size: 0.82rem; color: var(--accent); margin-bottom: 4px; }
    .edu-year { font-size: 0.75rem; color: var(--muted); }
    .ach-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 14px; }
    .ach-card { padding: 16px 18px; border-radius: 10px; font-size: 0.88rem; font-weight: 600; background: var(--surface2); border: 1px solid var(--border); border-left: 3px solid var(--primary); }
    #contact { text-align: center; }
    .contact-row { display: flex; justify-content: center; gap: 16px; flex-wrap: wrap; margin-top: 32px; }
    .contact-chip { display: flex; align-items: center; gap: 8px; padding: 12px 22px; border-radius: 10px; font-size: 0.875rem; font-weight: 600; background: var(--surface2); border: 1px solid var(--border); transition: all 0.2s; }
    .contact-chip:hover { border-color: var(--primary); color: var(--primary); }
    footer { text-align: center; padding: 28px; border-top: 1px solid var(--border); font-size: 0.8rem; color: var(--muted); }
    footer strong { background: linear-gradient(135deg, var(--primary), var(--accent)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
  </style>
</head>
<body>
  <nav>
    <div class="nav-logo">${(data.name || '').split(' ')[0]}.</div>
    <div class="nav-links">
      <a href="#about">About</a><a href="#skills">Skills</a>
      <a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#contact">Contact</a>
    </div>
  </nav>
  <section class="hero" id="home">
    <div class="hero-avatar">${initials}</div>
    <div class="hero-badge">&#10022; Open to Opportunities</div>
    <h1>${(data.name || '').split(' ')[0]} <span class="grad">${(data.name || '').split(' ').slice(1).join(' ')}</span></h1>
    <div class="hero-role">${data.role}</div>
    <p class="hero-tagline">${data.tagline}</p>
    <div class="hero-btns">
      <a href="#projects" class="btn-glow">View My Work</a>
      <a href="#contact" class="btn-ghost">Get In Touch</a>
    </div>
  </section>
  <section id="about" class="glass-section">
    <div class="sec-lbl">About Me</div>
    <h2 class="sec-title">Who I Am</h2>
    <div class="divider"></div>
    <p class="sec-sub">${data.about}</p>
    <div style="display:flex;flex-wrap:wrap;gap:16px;font-size:0.875rem;color:var(--muted);">
      <span>&#128205; ${data.location}</span>
      <span>&#128231; ${data.email}</span>
      <span>&#128222; ${data.phone}</span>
    </div>
    <div style="margin-top:18px;display:flex;gap:10px;">
      <a href="${data.github || '#'}" class="btn-ghost" style="padding:8px 18px;font-size:0.82rem;">GitHub &#8599;</a>
      <a href="${data.linkedin || '#'}" class="btn-glow" style="padding:8px 18px;font-size:0.82rem;">LinkedIn &#8599;</a>
    </div>
  </section>
  <section id="skills">
    <div class="sec-lbl">Expertise</div>
    <h2 class="sec-title">Skills &amp; Technologies</h2>
    <div class="divider"></div>
    ${skills}
  </section>
  <section id="projects" class="glass-section">
    <div class="sec-lbl">Work</div>
    <h2 class="sec-title">Featured Projects</h2>
    <div class="divider"></div>
    <p class="sec-sub">A selection of my best work and side projects.</p>
    <div class="projects-grid">${projects}</div>
  </section>
  <section id="experience">
    <div class="sec-lbl">Journey</div>
    <h2 class="sec-title">Experience</h2>
    <div class="divider"></div>
    <div class="timeline">${experience}</div>
  </section>
  <section id="education" class="glass-section">
    <div class="sec-lbl">Education</div>
    <h2 class="sec-title">Academic Background</h2>
    <div class="divider"></div>
    <div class="edu-grid">${education}</div>
  </section>
  <section id="achievements">
    <div class="sec-lbl">Achievements</div>
    <h2 class="sec-title">Awards &amp; Certifications</h2>
    <div class="divider"></div>
    <div class="ach-grid">${achievements}</div>
  </section>
  <section id="contact" class="glass-section">
    <div class="sec-lbl">Let's Talk</div>
    <h2 class="sec-title">Get In Touch</h2>
    <div class="divider" style="margin-left:auto;margin-right:auto;"></div>
    <p class="sec-sub" style="margin:0 auto;">Open to new opportunities &mdash; my inbox is always open!</p>
    <div class="contact-row">
      <a href="mailto:${data.email}" class="contact-chip">&#128231; ${data.email}</a>
      <a href="tel:${data.phone}" class="contact-chip">&#128222; ${data.phone}</a>
      <a href="${data.github || '#'}" class="contact-chip">GitHub</a>
      <a href="${data.linkedin || '#'}" class="contact-chip">LinkedIn</a>
    </div>
  </section>
  <footer>
    <p>Designed &amp; Built by <strong>${data.name}</strong> &nbsp;&bull;&nbsp; ${new Date().getFullYear()}</p>
  </footer>
  ${PALETTE_SCRIPT}
</body>
</html>`;
}

/* =============================================================
   ADVANCED (PREMIUM) PORTFOLIO  —  Luxury gold gradient,
   floating particles, animated stats, skill bars, full layout
============================================================= */
function generateAdvancedPortfolioHTML(data) {
  const initials = (data.name || 'MV').split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  const totalSkills = (data.skills || []).length;
  const totalProjects = (data.projects || []).length;

  const skillsHalf = Math.ceil((data.skills || []).length / 2);
  const skills = (data.skills || []).map((s, i) => {
    const pct = 72 + (i % 5) * 5;
    return `
    <div class="skill-item">
      <div class="skill-top"><span class="skill-name">${s}</span><span class="skill-pct">${pct}%</span></div>
      <div class="skill-track"><div class="skill-fill" style="--pct:${pct}%;animation-delay:${i*0.08}s"></div></div>
    </div>`;
  }).join('');

  const projects = (data.projects || []).map((p, i) => `
    <div class="proj-card" style="animation-delay:${i * 0.15}s">
      <div class="proj-num">0${i+1}</div>
      <div class="proj-stack">${p.tech}</div>
      <h3 class="proj-name">${p.title}</h3>
      <p class="proj-desc">${p.desc}</p>
      <a href="${p.link || '#'}" class="proj-cta">Explore <span class="arrow">&#8594;</span></a>
      <div class="proj-bg-glow"></div>
    </div>`).join('');

  const experience = (data.experience || []).map(e => `
    <div class="exp-block">
      <div class="exp-left">
        <div class="exp-company">${e.company}</div>
        <div class="exp-duration">${e.duration}</div>
      </div>
      <div class="exp-right">
        <div class="exp-role">${e.role}</div>
        <p class="exp-desc">${e.desc}</p>
      </div>
    </div>`).join('');

  const education = (data.education || []).map(e => `
    <div class="edu-block">
      <div class="edu-icon">&#127891;</div>
      <div>
        <div class="edu-degree">${e.degree}</div>
        <div class="edu-inst">${e.institution}</div>
        <div class="edu-year">${e.year}</div>
      </div>
    </div>`).join('');

  const achievements = (data.achievements || []).map((a, i) => `
    <div class="ach-badge" style="animation-delay:${i*0.1}s">
      <div class="ach-icon">&#127942;</div>
      <div class="ach-text">${a}</div>
    </div>`).join('');

  const particleStyles = Array.from({length: 30}, (_, i) => {
    const left = (Math.sin(i * 137.5) * 50 + 50).toFixed(1);
    const dur = (8 + (i % 7) * 1.5).toFixed(1);
    const delay = (i * 0.4).toFixed(1);
    const size = (1 + (i % 3) * 0.5).toFixed(1);
    return `<div class="particle" style="left:${left}%;animation-duration:${dur}s;animation-delay:${delay}s;width:${size}px;height:${size}px;"></div>`;
  }).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${data.name} &mdash; Premium Portfolio</title>
  <meta name="description" content="${data.tagline}" />
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --gold: #f59e0b; --gold2: #fbbf24;
      --purple: #8b5cf6; --blue: #3b82f6; --green: #10b981;
      --bg: #030712; --surface: #080f1e; --surface2: #0c1528;
      --border: rgba(255,255,255,0.06); --border2: rgba(245,158,11,0.2);
      --text: #f8fafc; --muted: #6b7280;
      --grad: linear-gradient(135deg, var(--gold), #f97316);
    }
    html { scroll-behavior: smooth; }
    body { font-family: 'Outfit', sans-serif; background: var(--bg); color: var(--text); line-height: 1.7; overflow-x: hidden; }
    a { text-decoration: none; color: inherit; }
    ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-thumb { background: var(--gold); border-radius: 2px; }
    .particles { position: fixed; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: 0; overflow: hidden; }
    .particle { position: absolute; border-radius: 50%; background: var(--gold); opacity: 0; animation: float-up linear infinite; }
    @keyframes float-up {
      0% { transform: translateY(100vh) scale(0); opacity: 0; }
      10% { opacity: 0.5; } 90% { opacity: 0.2; }
      100% { transform: translateY(-10vh) scale(1); opacity: 0; }
    }
    nav {
      position: fixed; top: 0; left: 0; right: 0; z-index: 500;
      display: flex; align-items: center; justify-content: space-between; padding: 14px 7%;
      background: rgba(3,7,18,0.9); backdrop-filter: blur(20px); border-bottom: 1px solid var(--border2);
    }
    .nav-logo { font-weight: 900; font-size: 1.25rem; background: var(--grad); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .nav-links { display: flex; gap: 30px; }
    .nav-links a { font-size: 0.85rem; font-weight: 600; color: var(--muted); transition: color 0.2s; }
    .nav-links a:hover { color: var(--gold); }
    .hero {
      position: relative; z-index: 1; min-height: 100vh;
      display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center;
      padding: 130px 7% 90px;
    }
    .hero::before {
      content: ''; position: absolute; inset: 0; z-index: -1;
      background: radial-gradient(ellipse 60% 50% at 50% 0%, rgba(245,158,11,0.18) 0%, transparent 65%),
                  radial-gradient(ellipse 40% 40% at 80% 60%, rgba(139,92,246,0.12) 0%, transparent 60%),
                  radial-gradient(ellipse 40% 40% at 20% 60%, rgba(59,130,246,0.12) 0%, transparent 60%);
    }
    .hero-ring { position: relative; width: 120px; height: 120px; margin: 0 auto 28px; }
    .hero-ring::before {
      content: ''; position: absolute; inset: -6px; border-radius: 50%;
      background: conic-gradient(from 0deg, var(--gold), var(--purple), var(--blue), var(--gold));
      animation: spin 4s linear infinite; z-index: 0;
    }
    .hero-ring::after { content: ''; position: absolute; inset: 0; background: var(--bg); border-radius: 50%; z-index: 1; margin: 3px; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .hero-initials {
      position: absolute; inset: 0; z-index: 2;
      display: flex; align-items: center; justify-content: center;
      font-size: 2.2rem; font-weight: 900;
      background: var(--grad); -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    }
    .hero-status { display: inline-flex; align-items: center; gap: 8px; padding: 6px 18px; border-radius: 30px; background: rgba(245,158,11,0.1); border: 1px solid var(--border2); font-size: 0.78rem; font-weight: 700; color: var(--gold); margin-bottom: 22px; letter-spacing: 0.5px; }
    .hero-status::before { content: ''; width: 7px; height: 7px; border-radius: 50%; background: var(--green); animation: blink 1.5s ease-in-out infinite; }
    @keyframes blink { 0%,100% { opacity: 1; } 50% { opacity: 0.3; } }
    .hero h1 { font-size: clamp(2.4rem, 6vw, 4.4rem); font-weight: 900; letter-spacing: -2px; line-height: 1.05; margin-bottom: 14px; }
    .name-grad { background: var(--grad); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .hero-role { font-size: 1.15rem; font-weight: 700; color: #a5b4fc; margin-bottom: 16px; }
    .hero-tagline { font-size: 1rem; color: var(--muted); max-width: 540px; margin: 0 auto 36px; line-height: 1.7; }
    .hero-cta { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; margin-bottom: 52px; }
    .btn-gold { padding: 14px 32px; border-radius: 12px; background: var(--grad); color: #000; font-weight: 800; font-size: 0.95rem; border: none; cursor: pointer; box-shadow: 0 4px 28px rgba(245,158,11,0.35); transition: all 0.3s; }
    .btn-gold:hover { transform: translateY(-3px); box-shadow: 0 10px 40px rgba(245,158,11,0.5); }
    .btn-glass { padding: 14px 32px; border-radius: 12px; border: 1.5px solid var(--border2); background: rgba(255,255,255,0.03); color: var(--text); font-weight: 700; font-size: 0.95rem; cursor: pointer; backdrop-filter: blur(8px); transition: all 0.25s; }
    .btn-glass:hover { border-color: var(--gold); color: var(--gold); }
    .stats-strip { display: flex; border: 1px solid var(--border2); border-radius: 14px; overflow: hidden; width: 100%; max-width: 600px; }
    .stat-block { flex: 1; padding: 18px 24px; text-align: center; background: rgba(245,158,11,0.04); border-right: 1px solid var(--border2); }
    .stat-block:last-child { border-right: none; }
    .stat-num { font-size: 1.8rem; font-weight: 900; background: var(--grad); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .stat-lbl { font-size: 0.72rem; color: var(--muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; margin-top: 2px; }
    section { position: relative; z-index: 1; padding: 90px 7%; }
    .sec-tag { display: inline-flex; align-items: center; gap: 8px; font-size: 0.7rem; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; color: var(--gold); margin-bottom: 10px; }
    .sec-tag::before { content: ''; width: 24px; height: 2px; background: var(--grad); border-radius: 1px; }
    .sec-h2 { font-size: clamp(2rem,4.5vw,2.8rem); font-weight: 900; letter-spacing: -1px; margin-bottom: 12px; }
    .sec-sub { font-size: 0.92rem; color: var(--muted); max-width: 500px; margin-bottom: 48px; line-height: 1.7; }
    .gold-line { width: 48px; height: 3px; border-radius: 2px; background: var(--grad); margin: 12px 0 36px; }
    .about-split { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: center; }
    @media(max-width:768px) { .about-split { grid-template-columns: 1fr; } }
    .about-body { font-size: 1rem; color: var(--muted); line-height: 1.85; margin-bottom: 24px; }
    .about-facts { display: flex; flex-direction: column; gap: 14px; }
    .fact-row { display: flex; align-items: center; gap: 12px; font-size: 0.9rem; }
    .fact-icon { font-size: 1.3rem; width: 36px; }
    .fact-val { font-weight: 600; }
    .about-links { display: flex; gap: 12px; margin-top: 28px; }
    .about-quote { position: relative; padding: 28px 28px 28px 36px; border-radius: 14px; background: rgba(245,158,11,0.05); border: 1px solid var(--border2); font-size: 1.05rem; font-style: italic; color: var(--text); line-height: 1.75; }
    .about-quote::before { content: '"'; position: absolute; top: -10px; left: 18px; font-size: 4rem; color: var(--gold); opacity: 0.4; font-style: normal; }
    .about-quote cite { display: block; margin-top: 14px; font-size: 0.82rem; font-style: normal; color: var(--gold); font-weight: 700; }
    .skills-bg { background: var(--surface); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); }
    .skills-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; }
    @media(max-width:640px) { .skills-cols { grid-template-columns: 1fr; } }
    .skill-item { margin-bottom: 20px; }
    .skill-top { display: flex; justify-content: space-between; font-size: 0.87rem; font-weight: 700; margin-bottom: 7px; }
    .skill-pct { color: var(--gold); }
    .skill-track { height: 5px; border-radius: 3px; background: rgba(255,255,255,0.06); overflow: hidden; }
    .skill-fill { height: 100%; border-radius: 3px; background: var(--grad); width: 0; animation: grow 1.3s cubic-bezier(.22,1,.36,1) forwards; }
    @keyframes grow { to { width: var(--pct); } }
    .projects-wrap { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 24px; }
    .proj-card { position: relative; border-radius: 18px; border: 1px solid var(--border2); background: var(--surface2); overflow: hidden; padding: 28px 28px 24px; transition: transform 0.35s, box-shadow 0.35s; animation: slide-up 0.6s ease both; }
    .proj-card:hover { transform: translateY(-8px); box-shadow: 0 20px 50px rgba(245,158,11,0.15); }
    @keyframes slide-up { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
    .proj-num { font-size: 3.5rem; font-weight: 900; background: var(--grad); -webkit-background-clip: text; -webkit-text-fill-color: transparent; opacity: 0.25; position: absolute; top: 16px; right: 22px; line-height: 1; }
    .proj-stack { font-size: 0.7rem; font-weight: 800; text-transform: uppercase; letter-spacing: 1.5px; color: var(--gold); margin-bottom: 10px; }
    .proj-name { font-size: 1.15rem; font-weight: 800; margin-bottom: 10px; }
    .proj-desc { font-size: 0.85rem; color: var(--muted); margin-bottom: 18px; line-height: 1.65; }
    .proj-cta { display: inline-flex; align-items: center; gap: 6px; font-size: 0.82rem; font-weight: 700; color: var(--gold); }
    .proj-cta:hover .arrow { margin-left: 4px; }
    .arrow { display: inline-block; transition: margin 0.2s; }
    .proj-bg-glow { position: absolute; bottom: -40px; left: -40px; width: 160px; height: 160px; border-radius: 50%; background: radial-gradient(circle, rgba(245,158,11,0.12), transparent 70%); pointer-events: none; }
    .exp-block { display: flex; border: 1px solid var(--border2); border-radius: 14px; overflow: hidden; margin-bottom: 18px; background: var(--surface2); }
    .exp-left { flex: 0 0 180px; padding: 22px 20px; background: rgba(245,158,11,0.05); border-right: 1px solid var(--border2); }
    .exp-company { font-size: 0.88rem; font-weight: 800; color: var(--gold); margin-bottom: 6px; }
    .exp-duration { font-size: 0.75rem; color: var(--muted); font-weight: 600; }
    .exp-right { flex: 1; padding: 22px 24px; }
    .exp-role { font-size: 1.02rem; font-weight: 800; margin-bottom: 8px; }
    .exp-desc { font-size: 0.85rem; color: var(--muted); line-height: 1.65; }
    @media(max-width:640px) { .exp-block { flex-direction: column; } .exp-left { flex: none; border-right: none; border-bottom: 1px solid var(--border2); } }
    .edu-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 18px; }
    .edu-block { display: flex; gap: 16px; align-items: flex-start; padding: 22px; border-radius: 14px; border: 1px solid var(--border2); background: var(--surface2); }
    .edu-icon { font-size: 1.8rem; flex-shrink: 0; }
    .edu-degree { font-size: 0.95rem; font-weight: 800; margin-bottom: 4px; }
    .edu-inst { font-size: 0.82rem; color: #a5b4fc; margin-bottom: 4px; }
    .edu-year { font-size: 0.75rem; color: var(--muted); }
    .ach-wrap { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; }
    .ach-badge { display: flex; align-items: flex-start; gap: 14px; padding: 20px; border-radius: 14px; border: 1px solid var(--border2); background: var(--surface2); animation: slide-up 0.6s ease both; transition: transform 0.25s, box-shadow 0.25s; }
    .ach-badge:hover { transform: translateY(-4px); box-shadow: 0 10px 30px rgba(245,158,11,0.12); }
    .ach-icon { font-size: 1.6rem; flex-shrink: 0; }
    .ach-text { font-size: 0.88rem; font-weight: 600; line-height: 1.5; padding-top: 4px; }
    .contact-section { background: var(--surface); border-top: 1px solid var(--border); text-align: center; }
    .contact-email-link { display: inline-block; font-size: 1.6rem; font-weight: 900; background: var(--grad); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin: 28px 0; }
    .contact-chips { display: flex; justify-content: center; gap: 14px; flex-wrap: wrap; margin-top: 16px; }
    .contact-chip { display: flex; align-items: center; gap: 8px; padding: 12px 22px; border-radius: 12px; font-size: 0.875rem; font-weight: 700; background: var(--surface2); border: 1px solid var(--border2); transition: all 0.25s; }
    .contact-chip:hover { background: rgba(245,158,11,0.08); border-color: var(--gold); color: var(--gold); }
    footer { position: relative; z-index: 1; text-align: center; padding: 32px; border-top: 1px solid var(--border); font-size: 0.82rem; color: var(--muted); }
    .footer-logo { font-size: 1.2rem; font-weight: 900; background: var(--grad); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-bottom: 8px; }
  </style>
</head>
<body>
  <div class="particles">${particleStyles}</div>
  <nav>
    <div class="nav-logo">${(data.name || '').split(' ')[0]}.</div>
    <div class="nav-links">
      <a href="#about">About</a><a href="#skills">Skills</a>
      <a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#contact">Contact</a>
    </div>
  </nav>

  <section class="hero" id="home">
    <div class="hero-ring">
      <div class="hero-initials">${initials}</div>
    </div>
    <div class="hero-status">Available for Work</div>
    <h1>${(data.name || '').split(' ')[0]} <span class="name-grad">${(data.name || '').split(' ').slice(1).join(' ')}</span></h1>
    <div class="hero-role">${data.role}</div>
    <p class="hero-tagline">${data.tagline}</p>
    <div class="hero-cta">
      <a href="#projects" class="btn-gold">&#128640; View My Work</a>
      <a href="#contact" class="btn-glass">&#9993;&#65039; Let's Connect</a>
    </div>
    <div class="stats-strip">
      <div class="stat-block"><div class="stat-num">${totalProjects}+</div><div class="stat-lbl">Projects</div></div>
      <div class="stat-block"><div class="stat-num">${totalSkills}+</div><div class="stat-lbl">Skills</div></div>
      <div class="stat-block"><div class="stat-num">100%</div><div class="stat-lbl">Dedication</div></div>
      <div class="stat-block"><div class="stat-num">&infin;</div><div class="stat-lbl">Curiosity</div></div>
    </div>
  </section>

  <section id="about">
    <div class="about-split">
      <div>
        <div class="sec-tag">About Me</div>
        <h2 class="sec-h2">Who I Am</h2>
        <div class="gold-line"></div>
        <p class="about-body">${data.about}</p>
        <div class="about-facts">
          <div class="fact-row"><span class="fact-icon">&#128205;</span><span class="fact-val">${data.location}</span></div>
          <div class="fact-row"><span class="fact-icon">&#128231;</span><span class="fact-val">${data.email}</span></div>
          <div class="fact-row"><span class="fact-icon">&#128222;</span><span class="fact-val">${data.phone}</span></div>
          <div class="fact-row"><span class="fact-icon">&#128188;</span><span class="fact-val">${data.role}</span></div>
        </div>
        <div class="about-links">
          <a href="${data.github || '#'}" class="btn-glass" style="padding:9px 20px;font-size:0.82rem;">GitHub &#8599;</a>
          <a href="${data.linkedin || '#'}" class="btn-gold" style="padding:9px 20px;font-size:0.82rem;">LinkedIn &#8599;</a>
        </div>
      </div>
      <div class="about-quote">
        ${data.tagline || 'Passionate about building elegant solutions to complex problems.'}
        <cite>&mdash; ${data.name}</cite>
      </div>
    </div>
  </section>

  <section id="skills" class="skills-bg">
    <div class="sec-tag">Expertise</div>
    <h2 class="sec-h2">Skills &amp; Technologies</h2>
    <div class="gold-line"></div>
    <p class="sec-sub">Technologies I use to bring ideas to life, built over years of real-world experience.</p>
    <div class="skills-cols">${skills}</div>
  </section>

  <section id="projects">
    <div class="sec-tag">Work</div>
    <h2 class="sec-h2">Featured Projects</h2>
    <div class="gold-line"></div>
    <p class="sec-sub">A curated selection of my most impactful work and side projects.</p>
    <div class="projects-wrap">${projects}</div>
  </section>

  <section id="experience" class="skills-bg">
    <div class="sec-tag">Journey</div>
    <h2 class="sec-h2">Experience</h2>
    <div class="gold-line"></div>
    <p class="sec-sub">My professional background and career milestones.</p>
    ${experience}
  </section>

  <section id="education">
    <div class="sec-tag">Education</div>
    <h2 class="sec-h2">Academic Background</h2>
    <div class="gold-line"></div>
    <div class="edu-grid">${education}</div>
  </section>

  <section id="achievements" class="skills-bg">
    <div class="sec-tag">Achievements</div>
    <h2 class="sec-h2">Awards &amp; Certifications</h2>
    <div class="gold-line"></div>
    <div class="ach-wrap">${achievements}</div>
  </section>

  <section id="contact" class="contact-section">
    <div class="sec-tag" style="display:inline-flex;margin:0 auto 10px;">Let's Talk</div>
    <h2 class="sec-h2">Get In Touch</h2>
    <div class="gold-line" style="margin:10px auto 14px;"></div>
    <p class="sec-sub" style="margin:0 auto;">Open to new opportunities. Let's build something amazing together!</p>
    <a href="mailto:${data.email}" class="contact-email-link">${data.email}</a>
    <div class="contact-chips">
      <a href="tel:${data.phone}" class="contact-chip">&#128222; ${data.phone}</a>
      <a href="${data.github || '#'}" class="contact-chip">GitHub</a>
      <a href="${data.linkedin || '#'}" class="contact-chip">LinkedIn</a>
    </div>
  </section>

  <footer>
    <div class="footer-logo">${(data.name || '').split(' ')[0]}.</div>
    <p>Designed &amp; Built by <strong style="color:var(--gold)">${data.name}</strong> &nbsp;&bull;&nbsp; ${new Date().getFullYear()}</p>
  </footer>

  <script>
    // Animate skill bars when scrolled into view
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.querySelectorAll('.skill-fill').forEach(bar => {
            bar.style.animationPlayState = 'running';
          });
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
      observer.observe(skillsSection);
      skillsSection.querySelectorAll('.skill-fill').forEach(b => b.style.animationPlayState = 'paused');
    }
  </script>
  ${PALETTE_SCRIPT}
</body>
</html>`;
}

/* =============================================================
   DEVELOPER AI PORTFOLIO  —  Terminal/AI dev aesthetic
   Inspired by redoyanulhaque.me — neon glows, typing effect,
   floating tags, terminal cards, dark futuristic layout
============================================================= */
function generateDeveloperPortfolioHTML(data) {
  const initials = (data.name || 'Dev').split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  const firstName = (data.name || '').split(' ')[0];
  const lastName  = (data.name || '').split(' ').slice(1).join(' ');
  const roles = [data.role || 'Developer', 'Problem Solver', 'Tech Enthusiast'];

  const skillTags = (data.skills || []).map((s, i) => {
    const colors = [
      'rgba(0,255,163,0.15)', 'rgba(0,195,255,0.15)', 'rgba(170,0,255,0.15)',
      'rgba(255,140,0,0.15)', 'rgba(255,50,100,0.15)', 'rgba(50,200,255,0.15)'
    ];
    const borders = [
      'rgba(0,255,163,0.5)', 'rgba(0,195,255,0.5)', 'rgba(170,0,255,0.5)',
      'rgba(255,140,0,0.5)', 'rgba(255,50,100,0.5)', 'rgba(50,200,255,0.5)'
    ];
    const c = i % colors.length;
    return `<span class="stag" style="background:${colors[c]};border-color:${borders[c]}">${s}</span>`;
  }).join('');

  const skillBars = (data.skills || []).map((s, i) => {
    const pct = 75 + (i % 5) * 5;
    return `
    <div class="sb-row">
      <div class="sb-info"><span class="sb-name">${s}</span><span class="sb-pct">${pct}%</span></div>
      <div class="sb-track"><div class="sb-fill" style="--w:${pct}%;animation-delay:${i*0.1}s"></div></div>
    </div>`;
  }).join('');

  const projects = (data.projects || []).map((p, i) => `
    <div class="proj-card" style="animation-delay:${i*0.15}s">
      <div class="proj-header">
        <div class="proj-dot"></div>
        <span class="proj-stack">${p.tech}</span>
      </div>
      <h3 class="proj-title">${p.title}</h3>
      <p class="proj-desc">${p.desc}</p>
      <a href="${p.link || '#'}" class="proj-link">View Project <span>→</span></a>
      <div class="proj-shine"></div>
    </div>`).join('');

  const experience = (data.experience || []).map((e, i) => `
    <div class="exp-item" style="animation-delay:${i*0.1}s">
      <div class="exp-timeline-dot"></div>
      <div class="exp-body">
        <div class="exp-role-line">
          <span class="exp-role">${e.role}</span>
          <span class="exp-dur">${e.duration}</span>
        </div>
        <div class="exp-company">@ ${e.company}</div>
        <p class="exp-desc">${e.desc}</p>
      </div>
    </div>`).join('');

  const education = (data.education || []).map(e => `
    <div class="edu-card">
      <div class="edu-icon">🎓</div>
      <div>
        <div class="edu-degree">${e.degree}</div>
        <div class="edu-inst">${e.institution}</div>
        <div class="edu-year">${e.year}</div>
      </div>
    </div>`).join('');

  const achievements = (data.achievements || []).map((a, i) => `
    <div class="ach-item" style="animation-delay:${i*0.08}s">
      <span class="ach-bullet">▹</span>
      <span>${a}</span>
    </div>`).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${data.name} — AI Developer Portfolio</title>
  <meta name="description" content="${data.tagline}" />
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --cyan:    #00ffa3;
      --blue:    #00c3ff;
      --purple:  #aa00ff;
      --bg:      #020409;
      --bg2:     #080c14;
      --bg3:     #0d1117;
      --border:  rgba(0,255,163,0.12);
      --border2: rgba(0,195,255,0.12);
      --text:    #e6edf3;
      --muted:   #7d8590;
      --mono:    'JetBrains Mono', monospace;
    }
    html { scroll-behavior: smooth; }
    body { font-family: 'Inter', sans-serif; background: var(--bg); color: var(--text); line-height: 1.7; overflow-x: hidden; }
    a { text-decoration: none; color: inherit; }
    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-thumb { background: var(--cyan); border-radius: 2px; opacity: 0.4; }

    /* ── Noise overlay ── */
    body::before {
      content:''; position:fixed; inset:0; pointer-events:none; z-index:0;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E");
      opacity:0.4;
    }

    /* ── NAV ── */
    nav {
      position: fixed; top: 0; left: 0; right: 0; z-index: 500;
      display: flex; align-items: center; justify-content: space-between;
      padding: 14px 6%;
      background: rgba(2,4,9,0.85); backdrop-filter: blur(16px);
      border-bottom: 1px solid var(--border);
    }
    .nav-logo {
      font-family: var(--mono); font-size: 1rem; font-weight: 700;
      color: var(--cyan);
    }
    .nav-logo span { color: var(--text); }
    .nav-links { display: flex; gap: 28px; }
    .nav-links a {
      font-size: 0.82rem; font-weight: 500; color: var(--muted);
      transition: color 0.2s; font-family: var(--mono);
    }
    .nav-links a:hover { color: var(--cyan); }
    .nav-cta {
      padding: 7px 18px; border-radius: 6px;
      border: 1px solid var(--cyan); color: var(--cyan);
      font-size: 0.82rem; font-weight: 600; font-family: var(--mono);
      transition: all 0.2s; cursor: pointer; background: transparent;
    }
    .nav-cta:hover { background: rgba(0,255,163,0.08); box-shadow: 0 0 14px rgba(0,255,163,0.2); }

    /* ── HERO ── */
    .hero {
      min-height: 100vh; display: flex; align-items: center;
      padding: 120px 6% 80px;
      position: relative; overflow: hidden;
    }
    .hero::before {
      content:''; position:absolute; inset:0; z-index:0;
      background:
        radial-gradient(ellipse 55% 45% at 70% 40%, rgba(0,255,163,0.06) 0%, transparent 65%),
        radial-gradient(ellipse 45% 55% at 20% 60%, rgba(0,195,255,0.06) 0%, transparent 65%);
    }
    .hero-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; position:relative; z-index:1; width:100%; }
    .hero-left {}
    .hero-status {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 5px 14px; border-radius: 30px;
      border: 1px solid rgba(0,255,163,0.3);
      background: rgba(0,255,163,0.06);
      font-family: var(--mono); font-size: 0.75rem; font-weight: 600;
      color: var(--cyan); margin-bottom: 24px;
    }
    .status-dot {
      width: 7px; height: 7px; border-radius: 50%;
      background: var(--cyan); animation: pulse 1.5s ease-in-out infinite;
    }
    @keyframes pulse { 0%,100% { opacity:1; box-shadow:0 0 0 0 rgba(0,255,163,0.4); } 50% { opacity:.6; box-shadow:0 0 0 5px rgba(0,255,163,0); } }
    .hero h1 { font-size: clamp(2.2rem, 5vw, 3.8rem); font-weight: 800; line-height: 1.1; letter-spacing: -1.5px; margin-bottom: 4px; }
    .hero h1 .name-hi { color: var(--cyan); }
    .hero-role {
      font-family: var(--mono); font-size: 1.05rem; font-weight: 500;
      color: var(--blue); margin: 12px 0 18px; min-height: 1.4em;
    }
    .cursor { display: inline-block; width: 2px; height: 1em; background: var(--blue); margin-left: 2px; animation: blink 0.8s step-end infinite; vertical-align: text-bottom; }
    @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
    .hero-desc { font-size: 0.95rem; color: var(--muted); max-width: 460px; line-height: 1.75; margin-bottom: 32px; }
    .hero-actions { display: flex; gap: 14px; flex-wrap: wrap; }
    .btn-primary {
      padding: 12px 28px; border-radius: 8px;
      background: linear-gradient(135deg, var(--cyan), #00b4d8);
      color: #020409; font-weight: 700; font-size: 0.9rem;
      border: none; cursor: pointer; transition: all 0.25s;
      box-shadow: 0 4px 24px rgba(0,255,163,0.3);
    }
    .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 36px rgba(0,255,163,0.45); }
    .btn-ghost {
      padding: 12px 28px; border-radius: 8px;
      border: 1px solid rgba(0,255,163,0.35);
      background: transparent; color: var(--cyan);
      font-weight: 600; font-size: 0.9rem;
      cursor: pointer; transition: all 0.25s; font-family: var(--mono);
    }
    .btn-ghost:hover { background: rgba(0,255,163,0.06); border-color: var(--cyan); }

    /* Hero right — terminal card */
    .hero-right { position: relative; }
    .terminal {
      background: var(--bg3);
      border: 1px solid rgba(0,255,163,0.18);
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 0 60px rgba(0,255,163,0.06), 0 20px 60px rgba(0,0,0,0.5);
    }
    .terminal-bar {
      display: flex; align-items: center; gap: 8px;
      padding: 12px 16px;
      background: rgba(255,255,255,0.03);
      border-bottom: 1px solid rgba(0,255,163,0.1);
    }
    .t-dot { width: 12px; height: 12px; border-radius: 50%; }
    .t-dot-r { background: #ff5f57; }
    .t-dot-y { background: #ffbd2e; }
    .t-dot-g { background: var(--cyan); opacity: 0.8; }
    .terminal-title { font-family: var(--mono); font-size: 0.75rem; color: var(--muted); margin-left: 8px; }
    .terminal-body { padding: 20px; font-family: var(--mono); font-size: 0.82rem; line-height: 2; }
    .t-line { display: flex; gap: 10px; }
    .t-prompt { color: var(--cyan); user-select: none; }
    .t-cmd { color: var(--text); }
    .t-out-label { color: var(--blue); }
    .t-out { color: #a8d8a8; }
    .t-comment { color: var(--muted); }
    .t-blank { height: 8px; }

    /* Floating skill tags beside terminal */
    .float-tags {
      position: absolute; top: -20px; right: -20px;
      display: flex; flex-direction: column; gap: 8px;
    }
    .float-tag {
      padding: 5px 12px; border-radius: 20px;
      font-family: var(--mono); font-size: 0.72rem; font-weight: 600;
      border: 1px solid; backdrop-filter: blur(8px);
      animation: float 3s ease-in-out infinite;
      white-space: nowrap;
    }
    @keyframes float {
      0%,100% { transform: translateY(0); }
      50% { transform: translateY(-6px); }
    }

    /* ── SECTION COMMON ── */
    section { padding: 80px 6%; position: relative; z-index: 1; }
    .sec-tag {
      font-family: var(--mono); font-size: 0.72rem; font-weight: 600;
      color: var(--cyan); letter-spacing: 2px; text-transform: uppercase;
      display: flex; align-items: center; gap: 8px; margin-bottom: 8px;
    }
    .sec-tag::before { content:''; width: 30px; height: 1px; background: var(--cyan); }
    .sec-h2 { font-size: clamp(1.8rem,4vw,2.4rem); font-weight: 800; letter-spacing: -0.5px; margin-bottom: 10px; }
    .sec-sub { font-size: 0.9rem; color: var(--muted); margin-bottom: 40px; max-width: 500px; }
    .sec-divider { width: 40px; height: 2px; background: linear-gradient(90deg, var(--cyan), var(--blue)); border-radius: 1px; margin: 8px 0 32px; }
    .dark-section { background: var(--bg2); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); }

    /* ── ABOUT ── */
    .about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: start; }
    .about-avatar {
      width: 120px; height: 120px; border-radius: 50%;
      background: linear-gradient(135deg, var(--cyan), var(--blue));
      display: flex; align-items: center; justify-content: center;
      font-size: 2.4rem; font-weight: 900; color: #020409;
      margin-bottom: 20px;
      box-shadow: 0 0 0 3px rgba(0,255,163,0.2), 0 0 40px rgba(0,255,163,0.15);
    }
    .about-text p { font-size: 0.92rem; color: var(--muted); line-height: 1.8; margin-bottom: 14px; }
    .about-meta { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 10px; }
    .about-chip {
      display: flex; align-items: center; gap: 6px;
      padding: 5px 12px; border-radius: 6px;
      background: rgba(0,255,163,0.05);
      border: 1px solid var(--border);
      font-size: 0.8rem; color: var(--muted);
      font-family: var(--mono);
    }
    .about-chip span { color: var(--cyan); }

    /* ── SKILLS ── */
    .skills-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; }
    .stags-wrap { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
    .stag {
      padding: 5px 14px; border-radius: 6px; font-family: var(--mono);
      font-size: 0.78rem; font-weight: 600; border: 1px solid;
      transition: transform 0.2s;
    }
    .stag:hover { transform: translateY(-2px); }
    .sb-row { margin-bottom: 16px; }
    .sb-info { display: flex; justify-content: space-between; font-size: 0.82rem; margin-bottom: 6px; font-family: var(--mono); }
    .sb-name { color: var(--text); }
    .sb-pct { color: var(--cyan); }
    .sb-track { height: 5px; border-radius: 3px; background: rgba(255,255,255,0.06); overflow: hidden; }
    .sb-fill { height: 100%; border-radius: 3px; background: linear-gradient(90deg, var(--cyan), var(--blue)); width: 0; animation: sb-anim 1.2s ease forwards; }
    @keyframes sb-anim { to { width: var(--w, 80%); } }

    /* ── PROJECTS ── */
    .projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; }
    .proj-card {
      position: relative; overflow: hidden;
      padding: 24px; border-radius: 12px;
      background: var(--bg3);
      border: 1px solid rgba(0,255,163,0.1);
      transition: border-color 0.3s, transform 0.3s;
    }
    .proj-card:hover { border-color: rgba(0,255,163,0.4); transform: translateY(-6px); }
    .proj-shine {
      position: absolute; inset: 0; border-radius: 12px; pointer-events: none;
      background: radial-gradient(circle at 50% 0%, rgba(0,255,163,0.05) 0%, transparent 60%);
      opacity: 0; transition: opacity 0.3s;
    }
    .proj-card:hover .proj-shine { opacity: 1; }
    .proj-header { display: flex; align-items: center; gap: 8px; margin-bottom: 14px; }
    .proj-dot { width: 10px; height: 10px; border-radius: 50%; background: var(--cyan); box-shadow: 0 0 8px var(--cyan); }
    .proj-stack { font-family: var(--mono); font-size: 0.7rem; font-weight: 600; color: var(--blue); text-transform: uppercase; letter-spacing: 1px; }
    .proj-title { font-size: 1rem; font-weight: 700; margin-bottom: 8px; }
    .proj-desc { font-size: 0.84rem; color: var(--muted); margin-bottom: 18px; line-height: 1.65; }
    .proj-link { font-family: var(--mono); font-size: 0.82rem; font-weight: 600; color: var(--cyan); transition: color 0.2s; }
    .proj-link span { display: inline-block; transition: transform 0.2s; }
    .proj-link:hover span { transform: translateX(4px); }

    /* ── EXPERIENCE ── */
    .exp-list { display: flex; flex-direction: column; gap: 0; position: relative; }
    .exp-list::before {
      content:''; position:absolute; left:10px; top:14px; bottom:14px;
      width:1px; background: linear-gradient(to bottom, var(--cyan), transparent);
    }
    .exp-item { display: flex; gap: 24px; padding: 0 0 28px 0; position: relative; animation: fadeUp 0.5s ease both; }
    @keyframes fadeUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
    .exp-timeline-dot {
      width: 20px; height: 20px; border-radius: 50%;
      background: var(--bg3); border: 2px solid var(--cyan);
      flex-shrink: 0; margin-top: 4px; z-index:1;
      box-shadow: 0 0 10px rgba(0,255,163,0.4);
    }
    .exp-body { flex:1; background: var(--bg3); border: 1px solid rgba(0,255,163,0.1); border-radius: 10px; padding: 18px 20px; }
    .exp-role-line { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; flex-wrap: wrap; margin-bottom: 2px; }
    .exp-role { font-size: 1rem; font-weight: 700; }
    .exp-dur { font-family: var(--mono); font-size: 0.75rem; color: var(--cyan); }
    .exp-company { font-family: var(--mono); font-size: 0.82rem; color: var(--blue); margin-bottom: 8px; }
    .exp-desc { font-size: 0.85rem; color: var(--muted); }

    /* ── EDUCATION ── */
    .edu-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px; }
    .edu-card {
      display: flex; gap: 14px; align-items: flex-start;
      padding: 18px; border-radius: 10px;
      background: var(--bg3); border: 1px solid rgba(0,195,255,0.12);
      transition: border-color 0.2s;
    }
    .edu-card:hover { border-color: rgba(0,195,255,0.4); }
    .edu-icon { font-size: 1.6rem; flex-shrink: 0; margin-top: 2px; }
    .edu-degree { font-size: 0.92rem; font-weight: 700; margin-bottom: 3px; }
    .edu-inst { font-size: 0.8rem; color: var(--blue); margin-bottom: 2px; }
    .edu-year { font-family: var(--mono); font-size: 0.72rem; color: var(--muted); }

    /* ── ACHIEVEMENTS ── */
    .ach-list { display: flex; flex-direction: column; gap: 12px; }
    .ach-item {
      display: flex; gap: 12px; align-items: flex-start;
      padding: 14px 18px; border-radius: 8px;
      background: var(--bg3); border: 1px solid rgba(0,255,163,0.08);
      font-size: 0.88rem; font-weight: 500;
      animation: fadeUp 0.5s ease both;
      transition: border-color 0.2s;
    }
    .ach-item:hover { border-color: rgba(0,255,163,0.3); }
    .ach-bullet { color: var(--cyan); font-size: 1rem; flex-shrink: 0; margin-top: 1px; }

    /* ── STATS BAR ── */
    .ai-stats-bar {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 14px;
      margin-top: 32px; padding: 16px 20px; border-radius: 12px;
      background: rgba(8,12,20,0.85); border: 1px solid var(--border);
      backdrop-filter: blur(10px);
    }
    .stat-box { text-align: left; }
    .stat-num { font-size: 1.45rem; font-weight: 800; font-family: var(--mono); color: var(--cyan); }
    .stat-label { font-size: 0.74rem; color: var(--muted); text-transform: uppercase; letter-spacing: 0.5px; }

    /* ── AI CHAT TERMINAL (Redoyanul Haque Style) ── */
    .ai-chat-container {
      max-width: 820px; margin: 0 auto;
      background: var(--bg3); border: 1px solid rgba(0,255,163,0.2);
      border-radius: 14px; overflow: hidden;
      box-shadow: 0 10px 40px rgba(0,0,0,0.4), 0 0 40px rgba(0,255,163,0.05);
    }
    .chat-terminal-header {
      display: flex; align-items: center; gap: 8px;
      padding: 12px 18px; background: rgba(255,255,255,0.03);
      border-bottom: 1px solid rgba(0,255,163,0.12);
      font-family: var(--mono); font-size: 0.8rem; color: var(--cyan);
    }
    .chat-terminal-messages {
      padding: 20px; max-height: 280px; overflow-y: auto;
      display: flex; flex-direction: column; gap: 14px;
    }
    .chat-msg { display: flex; gap: 10px; align-items: flex-start; font-size: 0.86rem; line-height: 1.6; }
    .bot-badge {
      background: rgba(0,255,163,0.15); border: 1px solid var(--cyan);
      color: var(--cyan); padding: 2px 7px; border-radius: 4px;
      font-size: 0.7rem; font-family: var(--mono); font-weight: 700; flex-shrink: 0;
    }
    .user-badge {
      background: rgba(0,195,255,0.15); border: 1px solid var(--blue);
      color: var(--blue); padding: 2px 7px; border-radius: 4px;
      font-size: 0.7rem; font-family: var(--mono); font-weight: 700; flex-shrink: 0;
    }
    .chat-quick-chips {
      display: flex; flex-wrap: wrap; gap: 8px; padding: 10px 20px;
      background: rgba(0,0,0,0.25); border-top: 1px solid rgba(0,255,163,0.08);
    }
    .quick-chip {
      background: rgba(0,255,163,0.06); border: 1px solid rgba(0,255,163,0.2);
      color: var(--text); padding: 5px 12px; border-radius: 20px;
      font-size: 0.76rem; cursor: pointer; transition: all 0.2s; font-family: var(--mono);
    }
    .quick-chip:hover {
      background: rgba(0,255,163,0.15); border-color: var(--cyan); color: var(--cyan);
    }
    .chat-input-bar {
      display: flex; gap: 10px; padding: 14px 20px;
      background: rgba(2,4,9,0.8); border-top: 1px solid rgba(0,255,163,0.12);
    }
    .chat-input-bar input {
      flex: 1; background: rgba(255,255,255,0.05); border: 1px solid rgba(0,255,163,0.2);
      padding: 10px 14px; border-radius: 8px; color: var(--text); font-family: var(--mono); font-size: 0.85rem;
      outline: none;
    }
    .chat-input-bar input:focus { border-color: var(--cyan); box-shadow: 0 0 10px rgba(0,255,163,0.2); }
    .chat-send-btn {
      background: linear-gradient(135deg, var(--cyan), #00b4d8); color: #020409;
      font-weight: 700; font-family: var(--mono); font-size: 0.82rem;
      border: none; border-radius: 8px; padding: 0 20px; cursor: pointer;
      transition: all 0.2s;
    }
    .chat-send-btn:hover { transform: translateY(-1px); box-shadow: 0 4px 16px rgba(0,255,163,0.3); }

    /* ── 3D NEURAL CANVAS (Three.js Style) ── */
    #neural-canvas {
      position: absolute;
      top: 0; left: 0;
      width: 100%; height: 100%;
      pointer-events: none;
      z-index: 0;
      opacity: 0.65;
    }

    /* ── CHESSBOT WIDGET (Inspired by redoyanulhaque.me) ── */
    .chess-box-container {
      max-width: 820px; margin: 0 auto;
      background: var(--bg3); border: 1px solid rgba(0,195,255,0.2);
      border-radius: 14px; padding: 24px;
      box-shadow: 0 10px 40px rgba(0,0,0,0.4), 0 0 40px rgba(0,195,255,0.05);
    }
    .chess-board-grid {
      display: grid; grid-template-columns: 240px 1fr; gap: 32px; align-items: center;
    }
    @media (max-width: 650px) {
      .chess-board-grid { grid-template-columns: 1fr; }
    }
    .chess-tactics-display {
      width: 220px; height: 220px; margin: 0 auto;
      display: grid; grid-template-rows: repeat(4, 1fr);
      border: 3px solid rgba(0,195,255,0.3); border-radius: 8px; overflow: hidden;
      box-shadow: 0 0 20px rgba(0,195,255,0.15);
    }
    .chess-rank-row { display: grid; grid-template-columns: repeat(4, 1fr); }
    .chess-square {
      display: flex; align-items: center; justify-content: center;
      font-size: 1.8rem; cursor: pointer; user-select: none;
      transition: all 0.2s;
    }
    .chess-square.light { background: rgba(255,255,255,0.08); color: #ffffff; }
    .chess-square.dark { background: rgba(0,255,163,0.1); color: var(--cyan); }
    .chess-square:hover { transform: scale(1.1); text-shadow: 0 0 10px var(--cyan); }
    .chess-square.selected { background: rgba(0,195,255,0.35) !important; }
    .chess-eval-badge {
      display: inline-block; font-family: var(--mono); font-size: 0.76rem; font-weight: 700;
      color: var(--cyan); background: rgba(0,255,163,0.12); border: 1px solid rgba(0,255,163,0.35);
      padding: 4px 10px; border-radius: 20px; margin-bottom: 8px;
    }
    .chess-action-row { display: flex; gap: 10px; margin-top: 14px; flex-wrap: wrap; }
    .chess-btn {
      padding: 8px 18px; border-radius: 6px; font-family: var(--mono); font-size: 0.8rem;
      font-weight: 700; border: none; cursor: pointer;
      background: linear-gradient(135deg, var(--cyan), #00b4d8); color: #020409;
      transition: all 0.2s;
    }
    .chess-btn.ghost {
      background: transparent; border: 1px solid rgba(0,195,255,0.4); color: var(--blue);
    }
    .chess-btn:hover { transform: translateY(-1px); box-shadow: 0 4px 15px rgba(0,255,163,0.25); }

    /* ── CONTACT ── */
    .contact-section { text-align: center; }
    .contact-card {
      max-width: 600px; margin: 0 auto;
      padding: 40px; border-radius: 16px;
      background: var(--bg3); border: 1px solid rgba(0,255,163,0.15);
      box-shadow: 0 0 60px rgba(0,255,163,0.04);
    }
    .contact-email {
      font-size: 1.3rem; font-family: var(--mono); font-weight: 700;
      color: var(--cyan); margin: 16px 0 24px;
      display: block;
    }
    .contact-email:hover { text-shadow: 0 0 20px rgba(0,255,163,0.5); }
    .contact-chips { display: flex; justify-content: center; gap: 12px; flex-wrap: wrap; }
    .cc-btn {
      display: flex; align-items: center; gap: 7px;
      padding: 10px 20px; border-radius: 8px;
      border: 1px solid rgba(0,255,163,0.2);
      background: rgba(0,255,163,0.04);
      font-size: 0.85rem; font-weight: 600;
      color: var(--text); transition: all 0.2s;
      font-family: var(--mono);
    }
    .cc-btn:hover { border-color: var(--cyan); color: var(--cyan); background: rgba(0,255,163,0.06); }

    /* ── FOOTER ── */
    footer {
      text-align: center; padding: 28px;
      border-top: 1px solid var(--border);
      font-family: var(--mono); font-size: 0.78rem; color: var(--muted);
    }
    footer strong { color: var(--cyan); }

    /* ── RESPONSIVE ── */
    @media (max-width: 768px) {
      .hero-grid { grid-template-columns: 1fr; gap: 36px; }
      .hero-right { display: none; }
      .about-grid { grid-template-columns: 1fr; }
      .skills-layout { grid-template-columns: 1fr; }
    }
    @media (max-width: 480px) {
      .nav-links { display: none; }
      .hero { padding: 100px 5% 60px; }
      section { padding: 60px 5%; }
    }
  </style>
</head>
<body>

  <!-- NAV -->
  <nav>
    <div class="nav-logo">&gt; <span>${firstName}.</span></div>
    <div class="nav-links">
      <a href="#about">About</a>
      <a href="#skills">Skills</a>
      <a href="#projects">Projects</a>
      <a href="#ai-chat">AI Chat</a>
      <a href="#chess">Chessbot</a>
      <a href="#experience">Experience</a>
      <a href="#contact">Contact</a>
    </div>
    <a href="#contact" class="nav-cta">hire_me()</a>
  </nav>

  <!-- HERO -->
  <section class="hero" id="home">
    <canvas id="neural-canvas"></canvas>
    <div class="hero-grid">
      <div class="hero-left">
        <div class="hero-status">
          <div class="status-dot"></div>
          Available for AI &amp; Python Roles
        </div>
        <h1>Hi, I'm <span class="name-hi">${firstName}</span><br>${lastName}</h1>
        <div class="hero-role" id="typing-role">
          <span id="typed-text">${data.role || 'AI Developer | Python Engineer'}</span><span class="cursor"></span>
        </div>
        <p class="hero-desc">${data.tagline || data.about || 'Engineering intelligent agents & neural systems. Code is poetry, AI is the canvas.'}</p>
        <div class="hero-actions">
          <a href="#projects" class="btn-primary">View My Work</a>
          <a href="#ai-chat" class="btn-ghost">Ask AI Assistant</a>
          <a href="#contact" class="btn-ghost">Contact Me</a>
        </div>

        <div class="ai-stats-bar">
          <div class="stat-box">
            <div class="stat-num">4+</div>
            <div class="stat-label">Yrs Python</div>
          </div>
          <div class="stat-box">
            <div class="stat-num">15+</div>
            <div class="stat-label">AI Models &amp; Apps</div>
          </div>
          <div class="stat-box">
            <div class="stat-num">99.2%</div>
            <div class="stat-label">Model Accuracy</div>
          </div>
          <div class="stat-box">
            <div class="stat-num">50k+</div>
            <div class="stat-label">Inference Req/s</div>
          </div>
        </div>
      </div>

      <div class="hero-right">
        <div class="float-tags">
          ${(data.skills || []).slice(0, 4).map((s, i) => {
            const cols = [
              { bg: 'rgba(0,255,163,0.1)', border: 'rgba(0,255,163,0.4)', color: '#00ffa3' },
              { bg: 'rgba(0,195,255,0.1)', border: 'rgba(0,195,255,0.4)', color: '#00c3ff' },
              { bg: 'rgba(170,0,255,0.1)', border: 'rgba(170,0,255,0.4)', color: '#aa00ff' },
              { bg: 'rgba(255,140,0,0.1)', border: 'rgba(255,140,0,0.4)', color: '#ff8c00' },
            ];
            const c = cols[i % cols.length];
            return `<div class="float-tag" style="background:${c.bg};border-color:${c.border};color:${c.color};animation-delay:${i*0.4}s">${s}</div>`;
          }).join('')}
        </div>
        <div class="terminal">
          <div class="terminal-bar">
            <div class="t-dot t-dot-r"></div>
            <div class="t-dot t-dot-y"></div>
            <div class="t-dot t-dot-g"></div>
            <span class="terminal-title">portfolio.py</span>
          </div>
          <div class="terminal-body">
            <div class="t-line"><span class="t-prompt">$</span><span class="t-cmd"> python portfolio.py</span></div>
            <div class="t-blank"></div>
            <div class="t-line"><span class="t-out-label">Name&nbsp;&nbsp;&nbsp;:</span><span class="t-out"> ${data.name}</span></div>
            <div class="t-line"><span class="t-out-label">Role&nbsp;&nbsp;&nbsp;:</span><span class="t-out"> ${data.role || 'Developer'}</span></div>
            <div class="t-line"><span class="t-out-label">Skills :</span><span class="t-out"> ${(data.skills || []).slice(0, 3).join(', ')}</span></div>
            <div class="t-line"><span class="t-out-label">Status :</span><span class="t-out" style="color:var(--cyan)"> ✓ Open to work</span></div>
            <div class="t-blank"></div>
            <div class="t-line"><span class="t-comment"># ${data.tagline || 'Building innovative digital solutions'}</span></div>
            <div class="t-blank"></div>
            <div class="t-line"><span class="t-prompt">$</span><span class="t-cmd"> _</span><span class="cursor"></span></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ABOUT -->
  <section id="about" class="dark-section">
    <div class="sec-tag">About</div>
    <h2 class="sec-h2">Who I Am</h2>
    <div class="sec-divider"></div>
    <div class="about-grid">
      <div>
        <div class="about-avatar">${initials}</div>
        <div class="about-meta">
          ${data.location ? `<div class="about-chip"><span>📍</span> ${data.location}</div>` : ''}
          ${data.email ? `<div class="about-chip"><span>📧</span> ${data.email}</div>` : ''}
          ${data.phone ? `<div class="about-chip"><span>📞</span> ${data.phone}</div>` : ''}
        </div>
      </div>
      <div class="about-text">
        <p>${data.about || data.tagline}</p>
        <p>I am passionate about building efficient, scalable, and user-friendly digital solutions. With expertise in ${(data.skills || []).slice(0, 3).join(', ')}, I bring ideas to life through clean code and thoughtful design.</p>
      </div>
    </div>
  </section>

  <!-- SKILLS -->
  <section id="skills">
    <div class="sec-tag">Expertise</div>
    <h2 class="sec-h2">Skills & Technologies</h2>
    <div class="sec-divider"></div>
    <div class="skills-layout">
      <div>
        <p class="sec-sub">Technologies I work with daily</p>
        <div class="stags-wrap">${skillTags}</div>
      </div>
      <div>
        <p class="sec-sub">Proficiency levels</p>
        ${skillBars}
      </div>
    </div>
  </section>

  <!-- PROJECTS -->
  <section id="projects" class="dark-section">
    <div class="sec-tag">Work</div>
    <h2 class="sec-h2">Featured Projects</h2>
    <div class="sec-divider"></div>
    <div class="projects-grid">${projects}</div>
  </section>

  <!-- AI CHAT ASSISTANT (Redoyanul Haque Inspired) -->
  <section id="ai-chat">
    <div class="sec-tag">Interactive AI</div>
    <h2 class="sec-h2">Ask My AI Assistant</h2>
    <div class="sec-sub">Have questions about technical skills, neural models, Python systems, or hiring availability? Ask below:</div>
    <div class="sec-divider"></div>
    <div class="ai-chat-container">
      <div class="chat-terminal-header">
        <div class="t-dot t-dot-g"></div>
        <span>neural_assistant.py // Live Q&amp;A Agent</span>
      </div>
      <div class="chat-terminal-messages" id="chat-messages">
        <div class="chat-msg">
          <span class="bot-badge">AI BOT</span>
          <p>Hello! I am ${data.name}'s virtual AI assistant. Feel free to click a quick question below or ask me anything about my Python and AI engineering experience!</p>
        </div>
      </div>
      <div class="chat-quick-chips">
        <button class="quick-chip" onclick="handleQuickAsk('What are your core AI &amp; Python skills?')">🧠 Core AI &amp; Python Skills?</button>
        <button class="quick-chip" onclick="handleQuickAsk('Tell me about your featured projects')">🚀 Featured Projects?</button>
        <button class="quick-chip" onclick="handleQuickAsk('What is your engineering philosophy?')">💡 Philosophy?</button>
        <button class="quick-chip" onclick="handleQuickAsk('Are you open to hire?')">💼 Open to Work?</button>
      </div>
      <div class="chat-input-bar">
        <input type="text" id="chat-input" placeholder="Ask about Python, PyTorch, models, contact info..." onkeydown="if(event.key==='Enter')handleSendChat()" />
        <button class="chat-send-btn" onclick="handleSendChat()">Ask AI</button>
      </div>
    </div>
  </section>

  <!-- CHESSBOT WIDGET (Inspired by redoyanulhaque.me) -->
  <section id="chess" class="dark-section">
    <div class="sec-tag">Algorithmic Mini-Game</div>
    <h2 class="sec-h2">Neural Chessbot &amp; Logic Engine</h2>
    <div class="sec-sub">Inspired by Redoyanul Haque's custom built chess engine. Play an interactive tactical move against the neural engine:</div>
    <div class="sec-divider"></div>
    <div class="chess-box-container">
      <div class="chess-board-grid">
        <div class="chess-tactics-display">
          <div class="chess-rank-row">
            <span class="chess-square light" id="csq-0" onclick="handleChessSq(0)">♜</span>
            <span class="chess-square dark" id="csq-1" onclick="handleChessSq(1)">♞</span>
            <span class="chess-square light" id="csq-2" onclick="handleChessSq(2)">♝</span>
            <span class="chess-square dark" id="csq-3" onclick="handleChessSq(3)">♛</span>
          </div>
          <div class="chess-rank-row">
            <span class="chess-square dark" id="csq-4" onclick="handleChessSq(4)">♟</span>
            <span class="chess-square light" id="csq-5" onclick="handleChessSq(5)">♟</span>
            <span class="chess-square dark" id="csq-6" onclick="handleChessSq(6)">♟</span>
            <span class="chess-square light" id="csq-7" onclick="handleChessSq(7)">♟</span>
          </div>
          <div class="chess-rank-row">
            <span class="chess-square light" id="csq-8" onclick="handleChessSq(8)">·</span>
            <span class="chess-square dark" id="csq-9" onclick="handleChessSq(9)">·</span>
            <span class="chess-square light" id="csq-10" onclick="handleChessSq(10)">·</span>
            <span class="chess-square dark" id="csq-11" onclick="handleChessSq(11)">·</span>
          </div>
          <div class="chess-rank-row">
            <span class="chess-square dark" id="csq-12" onclick="handleChessSq(12)">♙</span>
            <span class="chess-square light" id="csq-13" onclick="handleChessSq(13)">♙</span>
            <span class="chess-square dark" id="csq-14" onclick="handleChessSq(14)">♙</span>
            <span class="chess-square light" id="csq-15" onclick="handleChessSq(15)">♔</span>
          </div>
        </div>
        <div class="chess-info-panel">
          <div class="chess-eval-badge">⚡ Neural Engine Eval: +2.8 (Advantage White)</div>
          <h4 style="margin: 8px 0; font-size: 1.05rem; font-weight: 700;">Tactical Position: Sicilian Defense Attack</h4>
          <p style="font-size: 0.85rem; color: var(--muted); line-height: 1.6;">
            Deep neural evaluation trained on master datasets with sub-5ms position evaluation. Click any piece on the board or run engine analysis below.
          </p>
          <div class="chess-action-row">
            <button class="chess-btn" onclick="handleChessAnalyze()">Simulate Neural Move</button>
            <button class="chess-btn ghost" onclick="resetChessTactics()">Reset Board</button>
          </div>
          <div id="chess-status-msg" style="margin-top: 14px; font-family: var(--mono); font-size: 0.8rem; color: var(--cyan);">
            Engine online. Ready to analyze tactical depth.
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- EXPERIENCE -->
  <section id="experience">
    <div class="sec-tag">Journey</div>
    <h2 class="sec-h2">Experience</h2>
    <div class="sec-divider"></div>
    <div class="exp-list">${experience}</div>
  </section>

  <!-- EDUCATION -->
  <section class="dark-section">
    <div class="sec-tag">Education</div>
    <h2 class="sec-h2">Academic Background</h2>
    <div class="sec-divider"></div>
    <div class="edu-grid">${education}</div>
  </section>

  <!-- ACHIEVEMENTS -->
  <section id="achievements">
    <div class="sec-tag">Achievements</div>
    <h2 class="sec-h2">Awards & Certifications</h2>
    <div class="sec-divider"></div>
    <div class="ach-list">${achievements}</div>
  </section>

  <!-- CONTACT -->
  <section id="contact" class="dark-section contact-section">
    <div class="sec-tag" style="justify-content:center">Contact</div>
    <h2 class="sec-h2">Get In Touch</h2>
    <div class="sec-divider" style="margin:8px auto 24px"></div>
    <div class="contact-card">
      <p style="color:var(--muted);font-size:0.9rem">Open to new opportunities — my inbox is always open!</p>
      <a href="mailto:${data.email}" class="contact-email">${data.email}</a>
      <div class="contact-chips">
        <a href="tel:${data.phone}" class="cc-btn">📞 ${data.phone}</a>
        <a href="${data.github || '#'}" class="cc-btn">⌥ GitHub</a>
        <a href="${data.linkedin || '#'}" class="cc-btn">in LinkedIn</a>
      </div>
    </div>
  </section>

  <footer>
    <p>Designed &amp; Built by <strong>${data.name}</strong> &bull; ${new Date().getFullYear()}</p>
  </footer>

  <script>
    // Typing animation
    (function(){
      var roles = ${JSON.stringify(roles)};
      var el = document.getElementById('typed-text');
      if (!el) return;
      var ri = 0, ci = 0, deleting = false;
      function tick() {
        var current = roles[ri];
        if (deleting) {
          el.textContent = current.slice(0, --ci);
          if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; setTimeout(tick, 400); return; }
          setTimeout(tick, 60);
        } else {
          el.textContent = current.slice(0, ++ci);
          if (ci === current.length) { deleting = true; setTimeout(tick, 2000); return; }
          setTimeout(tick, 90);
        }
      }
      setTimeout(tick, 800);
    })();

    // Animate skill bars on scroll
    (function(){
      var obs = new IntersectionObserver(function(entries){
        entries.forEach(function(e){
          if (e.isIntersecting) {
            e.target.querySelectorAll('.sb-fill').forEach(function(b){ b.style.animationPlayState='running'; });
            obs.unobserve(e.target);
          }
        });
      }, { threshold: 0.2 });
      var sec = document.getElementById('skills');
      if (sec) { obs.observe(sec); sec.querySelectorAll('.sb-fill').forEach(function(b){ b.style.animationPlayState='paused'; }); }
    })();

    // Interactive AI Chat Assistant logic
    window.handleQuickAsk = function(query) {
      var input = document.getElementById('chat-input');
      if (input) { input.value = query; handleSendChat(); }
    };

    window.handleSendChat = function() {
      var input = document.getElementById('chat-input');
      var container = document.getElementById('chat-messages');
      if (!input || !container) return;
      var q = input.value.trim();
      if (!q) return;

      var userDiv = document.createElement('div');
      userDiv.className = 'chat-msg';
      userDiv.innerHTML = '<span class="user-badge">YOU</span><p>' + escapeHtml(q) + '</p>';
      container.appendChild(userDiv);
      input.value = '';
      container.scrollTop = container.scrollHeight;

      setTimeout(function() {
        var reply = getAIReply(q);
        var botDiv = document.createElement('div');
        botDiv.className = 'chat-msg';
        botDiv.innerHTML = '<span class="bot-badge">AI BOT</span><p>' + reply + '</p>';
        container.appendChild(botDiv);
        container.scrollTop = container.scrollHeight;
      }, 450);
    };

    function escapeHtml(text) {
      var div = document.createElement('div');
      div.textContent = text;
      return div.innerHTML;
    }

    function getAIReply(query) {
      var q = query.toLowerCase();
      if (q.includes('skill') || q.includes('stack') || q.includes('python')) {
        return "${data.name} specializes in Python (FastAPI, Django, PyTorch, TensorFlow), LLM fine-tuning, RAG pipelines, React, Docker, and PostgreSQL with high-throughput microservices.";
      }
      if (q.includes('project') || q.includes('work')) {
        return "Key projects include autonomous conversational LLM agents, real-time computer vision networks, and high-concurrency async APIs. Check the 'Work' section above for live demos!";
      }
      if (q.includes('philosophy') || q.includes('quote')) {
        return "'Code is poetry. AI is the canvas.' ${data.name} believes in building elegant, maintainable code that powers next-gen intelligent automation.";
      }
      if (q.includes('hire') || q.includes('job') || q.includes('contact') || q.includes('available')) {
        return "Yes! ${data.name} is currently open to full-time, contract, and high-impact engineering opportunities. You can reach out directly via email at ${data.email} or by phone at ${data.phone}!";
      }
      return "Thanks for asking! ${data.name} is an engineer focused on Python, AI/ML, and intelligent software systems. Feel free to connect via ${data.email} to discuss technical collaborations!";
    }

    // 3D Neural Particle Mesh Animation (Three.js / WebGL Simulation)
    (function(){
      var canvas = document.getElementById('neural-canvas');
      if (!canvas) return;
      var ctx = canvas.getContext('2d');
      var w, h;
      var particles = [];
      function resize() {
        w = canvas.width = canvas.parentElement.offsetWidth || window.innerWidth;
        h = canvas.height = canvas.parentElement.offsetHeight || window.innerHeight;
      }
      resize();
      window.addEventListener('resize', resize);
      for (var i = 0; i < 40; i++) {
        particles.push({
          x: Math.random() * (w || 800),
          y: Math.random() * (h || 600),
          vx: (Math.random() - 0.5) * 0.7,
          vy: (Math.random() - 0.5) * 0.7,
          r: Math.random() * 2 + 1.2
        });
      }
      function draw() {
        if (!ctx) return;
        ctx.clearRect(0, 0, w, h);
        for (var i = 0; i < particles.length; i++) {
          var p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(0, 255, 163, 0.65)';
          ctx.fill();
          for (var j = i + 1; j < particles.length; j++) {
            var p2 = particles[j];
            var dx = p.x - p2.x, dy = p.y - p2.y;
            var dist = Math.sqrt(dx*dx + dy*dy);
            if (dist < 110) {
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = 'rgba(0, 195, 255, ' + (1 - dist / 110) * 0.28 + ')';
              ctx.lineWidth = 0.75;
              ctx.stroke();
            }
          }
        }
        requestAnimationFrame(draw);
      }
      draw();
    })();

    // Chessbot Mini Engine Handler
    var initialBoard = ['♜','♞','♝','♛','♟','♟','♟','♟','·','·','·','·','♙','♙','♙','♔'];
    var currentBoard = initialBoard.slice();
    window.handleChessSq = function(idx) {
      var sq = document.getElementById('csq-' + idx);
      var msg = document.getElementById('chess-status-msg');
      if (!sq || !msg) return;
      document.querySelectorAll('.chess-square').forEach(function(el){ el.classList.remove('selected'); });
      sq.classList.add('selected');
      msg.textContent = 'Piece selected at square #' + (idx + 1) + ' (' + currentBoard[idx] + '). Neural engine evaluating best response...';
    };

    window.handleChessAnalyze = function() {
      var msg = document.getElementById('chess-status-msg');
      var sq8 = document.getElementById('csq-8');
      var sq12 = document.getElementById('csq-12');
      if (sq8 && sq12 && msg) {
        sq12.textContent = '·';
        sq8.textContent = '♙';
        sq8.classList.add('selected');
        msg.textContent = '✓ Neural Engine played 1. e4 (Advantage +3.1). Tactical control of center established.';
      }
    };

    window.resetChessTactics = function() {
      var msg = document.getElementById('chess-status-msg');
      initialBoard.forEach(function(piece, i) {
        var el = document.getElementById('csq-' + i);
        if (el) {
          el.textContent = piece;
          el.classList.remove('selected');
        }
      });
      if (msg) msg.textContent = 'Board reset to opening state. Engine online.';
    };
  </script>
  ${PALETTE_SCRIPT}
</body>
</html>`;
}
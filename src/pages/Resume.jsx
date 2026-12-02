import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import { 
  FileText, Sparkles, Check, ChevronDown, ChevronRight, Upload, FileCode, Lock, Bot, Lightbulb, Edit3, Target, 
  Search, ShieldCheck, Mail, MessageSquare, History, ArrowRight, Eye, X, Download, Printer,
  Plus, Trash2, CheckCircle2, Wand2, Globe, GraduationCap, Briefcase, Award, SpellCheck, ArrowLeft, ZoomIn, User, Zap, Save, Menu
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import ResumeTemplateRenderer, { templatesRegistry } from '../components/templates/index.jsx';
import './ResumePage.css';

export default function Resume() {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedTemplate, setSelectedTemplate] = useState('ats-professional');
  const [viewMode, setViewMode] = useState('column');
  const [selectedFormat, setSelectedFormat] = useState('word');
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('heading');
  const [workspaceView, setWorkspaceView] = useState('overview'); // 'overview' (Sections list matching screenshot) or 'editor' (Full form page)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [spellCheckEnabled, setSpellCheckEnabled] = useState(true);
  const [showSaveToast, setShowSaveToast] = useState(false);
  const [showTemplatePicker, setShowTemplatePicker] = useState(false);
  const [showAllTemplates, setShowAllTemplates] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showTemplateGallery, setShowTemplateGallery] = useState(false);
  const [showATSScanModal, setShowATSScanModal] = useState(false);
  const [atsTargetRole, setAtsTargetRole] = useState('Software Engineer');
  const [isScanningATS, setIsScanningATS] = useState(false);
  const [scanAuditReport, setScanAuditReport] = useState(null);

  const [showSuggestionsPanel, setShowSuggestionsPanel] = useState(false);
  const [suggestionToast, setSuggestionToast] = useState('');

  const handleAddSuggestedSkill = (skill) => {
    setResumeData(prev => ({
      ...prev,
      skillsColumn2: [...(prev.skillsColumn2 || []), skill]
    }));
    setSuggestionToast(`Added "${skill}" to Technical Skills!`);
    setTimeout(() => setSuggestionToast(''), 2500);
  };

  const handleAddSuggestedCert = (title, issuer, date) => {
    setResumeData(prev => ({
      ...prev,
      certifications: [
        ...(prev.certifications || []),
        { id: Date.now(), title, issuer, date }
      ]
    }));
    setSuggestionToast(`Added "${title}" to Certifications!`);
    setTimeout(() => setSuggestionToast(''), 2500);
  };

  const handleAddSuggestedAchievement = (achievementText) => {
    setResumeData(prev => ({
      ...prev,
      achievements: [...(prev.achievements || []), achievementText]
    }));
    setSuggestionToast(`Added "${achievementText}" to Achievements!`);
    setTimeout(() => setSuggestionToast(''), 2500);
  };

  const handleExecuteATSScan = (roleName) => {
    const roleToScan = roleName || atsTargetRole || 'Software Engineer';
    setIsScanningATS(true);
    setScanAuditReport(null);

    setTimeout(() => {
      const allText = JSON.stringify(resumeData).toLowerCase();
      
      const roleKeywords = {
        'Software Engineer': ['react', 'javascript', 'python', 'java', 'sql', 'git', 'rest apis', 'data structures'],
        'Full Stack Developer': ['react', 'node.js', 'express', 'mongodb', 'sql', 'html', 'css', 'git', 'rest apis'],
        'Frontend Developer': ['react', 'javascript', 'html', 'css', 'tailwind', 'redux', 'typescript'],
        'Backend Engineer': ['node.js', 'python', 'java', 'sql', 'mysql', 'postgresql', 'docker', 'aws', 'rest apis'],
        'Data Scientist / ML': ['python', 'sql', 'machine learning', 'deep learning', 'cnn', 'pandas', 'numpy']
      };

      const expectedList = roleKeywords[roleToScan] || ['javascript', 'python', 'react', 'sql', 'git', 'rest apis'];
      
      const matched = expectedList.filter(k => allText.includes(k));
      const missing = expectedList.filter(k => !allText.includes(k));

      const baseScore = Math.round((matched.length / expectedList.length) * 40) + 55;
      const finalScore = Math.min(99, Math.max(60, baseScore));

      setScanAuditReport({
        role: roleToScan,
        score: finalScore,
        matched: matched.map(m => m.toUpperCase()),
        missing: missing.map(m => m.toUpperCase()),
        recommendation: finalScore >= 85 
          ? 'Exceptional keyword alignment! Your resume is highly optimized for ATS filters for this role.'
          : `Good match! Adding missing keywords like ${missing.slice(0, 3).map(m => m.toUpperCase()).join(', ')} will boost your score above 90%.`
      });
      setIsScanningATS(false);
    }, 850);
  };

  const [isFromAI, setIsFromAI] = useState(false);

  // Handle AI Resume Data Redirect
  useEffect(() => {
    const aiResumeState = location.state?.aiGeneratedResume;
    const fromAIWizard = location.state?.fromAIWizard;
    const initialMode = location.state?.initialMode;
    const hasNewAI = localStorage.getItem('hasNewAIResume');

    const mergeWithDefaults = (incoming) => (prev) => ({
      ...prev,
      ...incoming,
      heading: { ...prev.heading, ...(incoming.heading || {}) },
      skillsColumn1: incoming.skillsColumn1 || prev.skillsColumn1 || [],
      skillsColumn2: incoming.skillsColumn2 || prev.skillsColumn2 || [],
      academics: incoming.academics || prev.academics || [],
      projects: incoming.projects || prev.projects || [],
      hobbies: incoming.hobbies || prev.hobbies || [],
      fieldOfInterest: incoming.fieldOfInterest || prev.fieldOfInterest || [],
      languages: incoming.languages || prev.languages || [],
      experience: incoming.experience || prev.experience || [],
      achievements: incoming.achievements || prev.achievements || [],
      extracurricular: incoming.extracurricular || prev.extracurricular || [],
      certifications: incoming.certifications || prev.certifications || []
    });

    if (aiResumeState) {
      setResumeData(mergeWithDefaults(aiResumeState));
      if (location.state?.selectedTemplate) {
        setSelectedTemplate(location.state.selectedTemplate);
      }
      setShowSaveToast(true);
      setIsPreviewOpen(true);
      if (fromAIWizard) {
        setIsFromAI(false);
        setActiveSection('heading');
        setWorkspaceView(initialMode === 'direct' ? 'direct' : (initialMode || 'editor'));
      }
      localStorage.removeItem('aiEditorDirect');
      localStorage.removeItem('hasNewAIResume');
    } else if (hasNewAI === 'true') {
      const savedAIResume = localStorage.getItem('aiGeneratedResume');
      if (savedAIResume) {
        try {
          setResumeData(mergeWithDefaults(JSON.parse(savedAIResume)));
          setShowSaveToast(true);
          setIsPreviewOpen(true);
          setIsFromAI(false);
          setActiveSection('heading');
          setWorkspaceView('editor');
        } catch (e) {
          console.error(e);
        }
      }
      localStorage.removeItem('aiEditorDirect');
      localStorage.removeItem('hasNewAIResume');
    }
  }, [location.state]);

  // Pre-filled user details matching reference photo exactly
  const [resumeData, setResumeData] = useState({
    heading: {
      firstName: 'Mounika',
      surname: 'Gollamaryada',
      initials: 'MG',
      fullName: 'MOUNIKA GOLLAMARYADA',
      email: 'mounikay845@gmail.com',
      phone: '6301732426',
      city: 'Kurnool',
      country: 'Andhrapradesh',
      pinCode: '518319',
      location: 'Kurnool, Andhrapradesh 518319'
    },
    summary: 'I am currently pursuing a Bachelor of Technology in Computer Science and Engineering. Passionate about software development and building a strong foundation in programming, problem-solving, and application design. I enjoy learning new technologies, writing clean code, and developing adaptable applications with a quick-learning ability.',
    skillsColumn1: ['C', 'C++', 'Java', 'Python', 'Html'],
    skillsColumn2: ['CSS', 'SQL', 'Mysql', 'Microsoft office'],
    academics: [
      {
        id: 1,
        institution: 'Madanapalle Institute of Technology & Science',
        location: 'Angallu (Chittoor)',
        degree: 'B.Tech in Computer Science & Engineering',
        duration: '07/2022 - Present',
        details: [
          'Currently pursuing B.Tech in Computer Science & Engineering',
          'Completed online course on Joy of Computing Using Python'
        ]
      },
      {
        id: 2,
        institution: 'Bheemha Institute of Technology And Science',
        location: 'Adoni (Kurnool)',
        degree: 'Diploma in Computer Science & Engineering',
        duration: '07/2019 - 07/2022',
        details: [
          'Completed Diploma in Computer Science with 91.38% aggregate'
        ]
      }
    ],
    projects: [
      {
        id: 1,
        title: 'Age and Gender Direction using CNN',
        subtitle: 'Deep Learning & Computer Vision Application',
        duration: '3 weeks (Team Leader, 4 members)',
        description: 'Age and gender detection is a computer vision application that uses deep learning, specifically CNN (Convolutional Neural Networks) to automatically predict age group and gender.'
      }
    ],
    hobbies: ['Drawing', 'Painting', 'Reading Tech Blogs', 'Problem Solving'],
    fieldOfInterest: ['Web Development', 'Software Engineering', 'Artificial Intelligence & ML'],
    languages: ['English', 'Telugu', 'Hindi'],
    experience: [
      {
        id: 1,
        role: 'Web Development Intern',
        company: 'Tech Solutions Ltd.',
        duration: '2025 - Present',
        details: [
          'Building responsive React web applications with clean, modern CSS UIs.',
          'Collaborating on full-stack web applications and REST API integrations.'
        ]
      }
    ],
    achievements: [
      'Secured 1st Place in Inter-College Coding Competition 2024',
      'Completed Online Certification on Data Structures & Algorithms'
    ],
    extracurricular: [
      'Core Event Organizer for National Level Technical Symposium',
      'Active Volunteer in Community Social Service Drives (NSS)'
    ],
    certifications: [
      {
        id: 1,
        title: 'Joy of Computing Using Python',
        issuer: 'NPTEL / Swayam',
        date: '2023'
      },
      {
        id: 2,
        title: 'Full Stack Web Development Certification',
        issuer: 'Udemy / Coursera',
        date: '2024'
      }
    ]
  });

  // Sync edits continuously to localStorage so any edit or change updates immediately
  useEffect(() => {
    if (resumeData) {
      localStorage.setItem('userResumeData', JSON.stringify(resumeData));
      localStorage.setItem('aiGeneratedResume', JSON.stringify(resumeData));
    }
  }, [resumeData]);

  const handleOpenAIWizard = () => {
    navigate('/ai-resume-generator');
  };

  // Dynamic AI ATS Score Detector Engine
  const calculateATSMetrics = (data = {}) => {
    const heading = data.heading || {};
    const summary = data.summary || '';
    const skills1 = data.skillsColumn1 || [];
    const skills2 = data.skillsColumn2 || [];
    const categorized = data.skillsCategorized || {};
    const academics = data.academics || [];
    const projects = data.projects || [];
    const experience = data.experience || [];
    const certifications = data.certifications || [];
    const achievements = data.achievements || [];

    // 1. Contact & Heading Info (20 pts max)
    let contactScore = 0;
    if (heading.fullName || heading.firstName) contactScore += 5;
    if (heading.email && heading.email.includes('@')) contactScore += 5;
    if (heading.phone && heading.phone.length >= 7) contactScore += 5;
    if (heading.location || heading.city) contactScore += 5;

    // 2. Summary & Profile Quality (20 pts max)
    let summaryScore = 0;
    if (summary.trim().length > 0) summaryScore += 7;
    if (summary.trim().split(/\s+/).length >= 15) summaryScore += 7;
    if (/developer|engineer|built|pursuing|software|react|python|java|sql|project|design|code/i.test(summary)) summaryScore += 6;

    // 3. Technical Skills Density (20 pts max)
    let skillsCount = skills1.length + skills2.length;
    if (categorized.languages) {
      skillsCount += (categorized.languages.length + (categorized.frameworks?.length || 0) + (categorized.databases?.length || 0) + (categorized.tools?.length || 0));
    }
    let skillsScore = 0;
    if (skillsCount >= 3) skillsScore += 7;
    if (skillsCount >= 6) skillsScore += 7;
    if (skillsCount >= 9) skillsScore += 6;

    // 4. Projects & Practical Work (20 pts max)
    let projectScore = 0;
    if (projects.length >= 1) projectScore += 8;
    if (projects.length >= 2) projectScore += 6;
    if (projects.some(p => p.description && p.description.length > 20)) projectScore += 6;

    // 5. Education & Credentials (20 pts max)
    let eduScore = 0;
    if (academics.length >= 1) eduScore += 10;
    if (certifications.length >= 1 || achievements.length >= 1 || experience.length >= 1) eduScore += 10;

    const totalScore = Math.min(100, Math.max(0, contactScore + summaryScore + skillsScore + projectScore + eduScore));

    const keywordsScore = Math.min(99, Math.max(55, Math.round(skillsScore * 3.4 + summaryScore * 1.6)));
    const formatScore = Math.min(99, Math.max(60, Math.round(contactScore * 2.5 + eduScore * 2.4)));

    let statusTag = 'NEEDS IMPROVEMENT';
    let statusColor = '#ef4444';
    if (totalScore >= 85) {
      statusTag = 'EXCELLENT';
      statusColor = '#10b981';
    } else if (totalScore >= 70) {
      statusTag = 'VERY GOOD';
      statusColor = '#06b6d4';
    } else if (totalScore >= 55) {
      statusTag = 'GOOD';
      statusColor = '#ff6b00';
    }

    return {
      totalScore,
      keywordsScore,
      formatScore,
      statusTag,
      statusColor
    };
  };

  const categoryFilters = [
    { id: 'all', label: 'All Resumes' },
    { id: 'chronological', label: 'Reverse-Chronological' },
    { id: 'functional', label: 'Functional (Skill-Based)' },
    { id: 'combination', label: 'Combination (Hybrid)' },
    { id: 'academic', label: 'Academic & Research (CV)' },
    { id: 'creative', label: 'Creative & Portfolio' }
  ];

  const filteredTemplates = templatesRegistry.filter(t => selectedCategory === 'all' || t.category === selectedCategory);

  const currentTemplateObj = templatesRegistry.find(t => t.id === selectedTemplate) || templatesRegistry[0];

  // 13 Resume Sections List
  const sectionsList = [
    { id: 'heading', num: 1, name: 'Heading' },
    { id: 'photo', num: 2, name: 'Profile Photo' },
    { id: 'summary', num: 3, name: 'Summary' },
    { id: 'skills', num: 4, name: 'Skills' },
    { id: 'academics', num: 5, name: 'Academic Details' },
    { id: 'projects', num: 6, name: 'Projects' },
    { id: 'hobbies', num: 7, name: 'Hobbies and Interests' },
    { id: 'fieldOfInterest', num: 8, name: 'Field Of Interest' },
    { id: 'languages', num: 9, name: 'Languages' },
    { id: 'experience', num: 10, name: 'Experience' },
    { id: 'achievements', num: 11, name: 'Achievements' },
    { id: 'extracurricular', num: 12, name: 'Extracurricular Activities' },
    { id: 'certifications', num: 13, name: 'Certifications' },
  ];

  // Section Headers Meta Map for Form Page View
  const sectionMetaMap = {
    heading: {
      title: 'Edit the basics',
      subtitle: 'Include your full name and contact details so employers can reach you.'
    },
    photo: {
      title: 'Add your profile photo',
      subtitle: 'Upload a headshot to display on your resume.'
    },
    summary: {
      title: 'Write your summary',
      subtitle: 'Describe your professional background, key achievements, and strengths.'
    },
    skills: {
      title: 'Add your skills',
      subtitle: 'List your core technical and professional competencies.'
    },
    academics: {
      title: 'Education details',
      subtitle: 'Include your degrees, institutions, and academic achievements.'
    },
    projects: {
      title: 'Featured projects',
      subtitle: 'Showcase key applications, tools, or projects you built or led.'
    },
    hobbies: {
      title: 'Hobbies & Interests',
      subtitle: 'Share personal interests that showcase your personality.'
    },
    fieldOfInterest: {
      title: 'Fields of Interest',
      subtitle: 'Specify domain areas and specializations you are focused on.'
    },
    languages: {
      title: 'Languages known',
      subtitle: 'List languages you speak or write fluently.'
    },
    experience: {
      title: 'Work experience',
      subtitle: 'Detail your past roles, internships, and work history.'
    },
    achievements: {
      title: 'Achievements & Awards',
      subtitle: 'Highlight honors, hackathon wins, and key recognitions.'
    },
    extracurricular: {
      title: 'Extracurricular Activities',
      subtitle: 'Share leadership roles, clubs, volunteering, and organizing activities.'
    },
    certifications: {
      title: 'Certifications & Licenses',
      subtitle: 'Detail your verified courses, badges, and professional credentials.'
    }
  };

  const updateHeadingField = (field, value) => {
    setResumeData(prev => {
      const updatedHeading = { ...prev.heading, [field]: value };
      const fName = field === 'firstName' ? value : (updatedHeading.firstName || '');
      const sName = field === 'surname' ? value : (updatedHeading.surname || '');
      const cty = field === 'city' ? value : (updatedHeading.city || '');
      const cntry = field === 'country' ? value : (updatedHeading.country || '');
      const pin = field === 'pinCode' ? value : (updatedHeading.pinCode || '');
      
      updatedHeading.fullName = `${fName} ${sName}`.trim().toUpperCase();
      updatedHeading.initials = `${fName.charAt(0)}${sName.charAt(0)}`.toUpperCase() || 'MG';
      updatedHeading.location = [cty, cntry, pin].filter(Boolean).join(', ');
      
      return { ...prev, heading: updatedHeading };
    });
  };

  const openOverviewWorkspace = (defaultView = 'overview') => {
    const isMobile = window.innerWidth <= 768;
    setIsFromAI(false);
    setWorkspaceView(isMobile ? 'paper' : defaultView);
    setIsPreviewOpen(true);
    setMobileMenuOpen(false);
  };

  const handlePrintDownload = () => {
    openOverviewWorkspace();
    setTimeout(() => {
      window.print();
    }, 350);
  };

  const openSectionEditor = (sectionId) => {
    setActiveSection(sectionId);
    setWorkspaceView('editor');
    setIsPreviewOpen(true);
  };

  const handleSelectSectionFromOverview = (secId) => {
    setActiveSection(secId);
    setWorkspaceView('editor');
  };

  const handleBackToOverview = () => {
    setWorkspaceView('overview');
  };

  const handleSaveAndNext = () => {
    setShowSaveToast(true);
    setTimeout(() => setShowSaveToast(false), 2500);
    const currentIndex = sectionsList.findIndex(s => s.id === activeSection);
    if (currentIndex >= 0 && currentIndex < sectionsList.length - 1) {
      setActiveSection(sectionsList[currentIndex + 1].id);
    } else {
      setWorkspaceView('overview');
    }
  };

  const handleAIRephraseSummary = () => {
    setResumeData(prev => ({
      ...prev,
      summary: 'Proactive and detail-oriented Computer Science & Engineering undergraduate with expertise in React, Java, and Web Technologies. Adept at building responsive front-end UIs, solving complex algorithmic problems, and collaborating effectively in team environments. Eager to leverage technical skills in software engineering roles.'
    }));
  };

  // Add / Remove Education
  const handleAddAcademic = () => {
    setResumeData(prev => ({
      ...prev,
      academics: [
        ...prev.academics,
        {
          id: Date.now(),
          institution: '',
          location: '',
          degree: '',
          duration: '',
          details: []
        }
      ]
    }));
  };

  const handleRemoveAcademic = (id) => {
    setResumeData(prev => ({
      ...prev,
      academics: prev.academics.filter(item => item.id !== id)
    }));
  };

  // Add / Remove Project
  const handleAddProject = () => {
    setResumeData(prev => ({
      ...prev,
      projects: [
        ...prev.projects,
        {
          id: Date.now(),
          title: '',
          subtitle: '',
          duration: '',
          description: ''
        }
      ]
    }));
  };

  const handleRemoveProject = (id) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.filter(item => item.id !== id)
    }));
  };

  // Add / Remove Experience
  const handleAddExperience = () => {
    setResumeData(prev => ({
      ...prev,
      experience: [
        ...prev.experience,
        {
          id: Date.now(),
          role: '',
          company: '',
          duration: '',
          details: []
        }
      ]
    }));
  };

  const handleRemoveExperience = (id) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.filter(item => item.id !== id)
    }));
  };

  // Add / Remove Certification
  const handleAddCertification = () => {
    setResumeData(prev => ({
      ...prev,
      certifications: [
        ...prev.certifications,
        {
          id: Date.now(),
          title: '',
          issuer: '',
          date: ''
        }
      ]
    }));
  };

  const handleRemoveCertification = (id) => {
    setResumeData(prev => ({
      ...prev,
      certifications: prev.certifications.filter(item => item.id !== id)
    }));
  };

  // Document Content Component - Dynamic Template Engine
  const renderResumeDocContent = () => (
    <ResumeTemplateRenderer 
      templateId={selectedTemplate} 
      data={resumeData} 
      activeSection={activeSection} 
      onSelectSection={openSectionEditor} 
    />
  );

  const handlePhotoUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        const result = uploadEvent.target.result;
        setResumeData(prev => ({
          ...prev,
          heading: {
            ...prev.heading,
            photoUrl: result
          },
          photoUrl: result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePhoto = () => {
    setResumeData(prev => ({
      ...prev,
      heading: {
        ...prev.heading,
        photoUrl: ''
      },
      photoUrl: ''
    }));
  };

  // Render Clean Form Card for Section Editor Page matching reference image
  const renderSectionFormCard = () => {
    switch (activeSection) {
      case 'photo':
        return (
          <div className="section-form-stack" style={{ textAlign: 'center', padding: '10px 0' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
              <div style={{
                width: '130px',
                height: '130px',
                borderRadius: '50%',
                overflow: 'hidden',
                border: '3px solid #ff6b00',
                boxShadow: '0 6px 16px rgba(255, 107, 0, 0.2)',
                background: '#f3f4f6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {resumeData.heading?.photoUrl ? (
                  <img 
                    src={resumeData.heading.photoUrl} 
                    alt="Profile Preview" 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                  />
                ) : (
                  <User size={54} style={{ color: '#9ca3af' }} />
                )}
              </div>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
                <label className="btn-orange-gradient" style={{ cursor: 'pointer', padding: '10px 20px', borderRadius: '8px', fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '8px', fontWeight: '600' }}>
                  <Upload size={16} /> Choose & Upload Photo
                  <input 
                    type="file" 
                    accept="image/*" 
                    style={{ display: 'none' }} 
                    onChange={handlePhotoUpload} 
                  />
                </label>

                {resumeData.heading?.photoUrl && (
                  <button 
                    type="button" 
                    className="remove-entry-btn" 
                    style={{ padding: '10px 20px', borderRadius: '8px', fontSize: '0.9rem' }}
                    onClick={handleRemovePhoto}
                  >
                    <Trash2 size={16} /> Remove Photo
                  </button>
                )}
              </div>

              <p style={{ fontSize: '0.82rem', color: '#6b7280', margin: '4px 0 0 0' }}>
                Supported formats: JPG, PNG, WEBP (Max 5MB)
              </p>
            </div>
          </div>
        );

      case 'heading':
        return (
          <div className="section-form-grid">
            <div className="form-field-group full-width-field" style={{ marginBottom: '12px', background: '#fff7ed', padding: '12px 16px', borderRadius: '8px', border: '1px solid #ffedd5', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', overflow: 'hidden', background: '#e5e7eb', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {resumeData.heading?.photoUrl ? (
                    <img src={resumeData.heading.photoUrl} alt="Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <User size={24} style={{ color: '#9ca3af' }} />
                  )}
                </div>
                <div>
                  <strong style={{ fontSize: '0.9rem', color: '#1f2937' }}>Profile Photo</strong>
                  <div style={{ fontSize: '0.78rem', color: '#6b7280' }}>Add or change headshot image for your resume</div>
                </div>
              </div>
              <label className="btn-orange-gradient" style={{ cursor: 'pointer', padding: '6px 14px', borderRadius: '6px', fontSize: '0.82rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Upload size={14} /> Upload
                <input type="file" accept="image/*" style={{ display: 'none' }} onChange={handlePhotoUpload} />
              </label>
            </div>
            <div className="form-field-group">
              <label className="field-label-clean">First Name</label>
              <div className="input-with-check-box">
                <input 
                  type="text" 
                  className="clean-input-field" 
                  value={resumeData.heading.firstName || ''} 
                  onChange={(e) => updateHeadingField('firstName', e.target.value)} 
                />
                {(resumeData.heading.firstName || '').trim() !== '' && (
                  <CheckCircle2 size={18} className="input-check-icon green-check" />
                )}
              </div>
            </div>

            <div className="form-field-group">
              <label className="field-label-clean">Surname</label>
              <div className="input-with-check-box">
                <input 
                  type="text" 
                  className="clean-input-field" 
                  value={resumeData.heading.surname || ''} 
                  onChange={(e) => updateHeadingField('surname', e.target.value)} 
                />
                {(resumeData.heading.surname || '').trim() !== '' && (
                  <CheckCircle2 size={18} className="input-check-icon green-check" />
                )}
              </div>
            </div>

            <div className="form-field-group">
              <label className="field-label-clean">City</label>
              <div className="input-with-check-box">
                <input 
                  type="text" 
                  className="clean-input-field" 
                  value={resumeData.heading.city || ''} 
                  onChange={(e) => updateHeadingField('city', e.target.value)} 
                />
                {(resumeData.heading.city || '').trim() !== '' && (
                  <CheckCircle2 size={18} className="input-check-icon green-check" />
                )}
              </div>
            </div>

            <div className="form-field-group">
              <label className="field-label-clean">Country</label>
              <div className="input-with-check-box">
                <input 
                  type="text" 
                  className="clean-input-field" 
                  value={resumeData.heading.country || ''} 
                  onChange={(e) => updateHeadingField('country', e.target.value)} 
                />
                {(resumeData.heading.country || '').trim() !== '' && (
                  <CheckCircle2 size={18} className="input-check-icon green-check" />
                )}
              </div>
            </div>

            <div className="form-field-group">
              <label className="field-label-clean">Pin Code</label>
              <div className="input-with-check-box">
                <input 
                  type="text" 
                  className="clean-input-field" 
                  value={resumeData.heading.pinCode || ''} 
                  onChange={(e) => updateHeadingField('pinCode', e.target.value)} 
                />
                {(resumeData.heading.pinCode || '').trim() !== '' && (
                  <CheckCircle2 size={18} className="input-check-icon green-check" />
                )}
              </div>
            </div>

            <div className="form-field-group">
              <label className="field-label-clean">Phone</label>
              <div className="input-with-check-box">
                <input 
                  type="text" 
                  className="clean-input-field" 
                  value={resumeData.heading.phone || ''} 
                  onChange={(e) => updateHeadingField('phone', e.target.value)} 
                />
                {(resumeData.heading.phone || '').trim() !== '' && (
                  <CheckCircle2 size={18} className="input-check-icon green-check" />
                )}
              </div>
            </div>

            <div className="form-field-group full-width-field">
              <label className="field-label-clean">Job Title / Target Role</label>
              <div className="input-with-check-box">
                <input 
                  type="text" 
                  className="clean-input-field" 
                  placeholder="e.g. AI Developer | Python Engineer"
                  value={resumeData.heading.role || ''} 
                  onChange={(e) => updateHeadingField('role', e.target.value)} 
                />
                {(resumeData.heading.role || '').trim() !== '' && (
                  <CheckCircle2 size={18} className="input-check-icon green-check" />
                )}
              </div>
            </div>

            <div className="form-field-group full-width-field">
              <label className="field-label-clean">Email*</label>
              <div className="input-with-check-box">
                <input 
                  type="email" 
                  className="clean-input-field" 
                  value={resumeData.heading.email || ''} 
                  onChange={(e) => updateHeadingField('email', e.target.value)} 
                />
                {(resumeData.heading.email || '').trim() !== '' && (
                  <CheckCircle2 size={18} className="input-check-icon green-check" />
                )}
              </div>
            </div>
          </div>
        );

      case 'summary':
        return (
          <div className="section-form-stack">
            <div className="form-label-with-action">
              <label className="field-label-clean">Professional Summary</label>
              <button className="ai-assist-pill" onClick={handleAIRephraseSummary}>
                <Sparkles size={13} /> AI Rephrase Summary
              </button>
            </div>
            <div className="input-with-check-box">
              <textarea 
                rows={6} 
                className="clean-textarea-field" 
                value={resumeData.summary || ''} 
                onChange={(e) => setResumeData(prev => ({ ...prev, summary: e.target.value }))}
              />
              {(resumeData.summary || '').trim() !== '' && (
                <CheckCircle2 size={18} className="input-check-icon green-check top-check" />
              )}
            </div>
          </div>
        );

      case 'skills':
        return (
          <div className="section-form-stack">
            <div className="form-field-group full-width-field">
              <label className="field-label-clean">Primary Skills (Comma separated)</label>
              <div className="input-with-check-box">
                <input 
                  type="text" 
                  className="clean-input-field" 
                  value={(resumeData.skillsColumn1 || []).join(', ')} 
                  onChange={(e) => setResumeData(prev => ({ ...prev, skillsColumn1: e.target.value.split(',').map(s => s.trim()) }))} 
                />
                {(resumeData.skillsColumn1 || []).length > 0 && <CheckCircle2 size={18} className="input-check-icon green-check" />}
              </div>
            </div>

            <div className="form-field-group full-width-field" style={{ marginTop: '16px' }}>
              <label className="field-label-clean">Secondary Skills (Comma separated)</label>
              <div className="input-with-check-box">
                <input 
                  type="text" 
                  className="clean-input-field" 
                  value={(resumeData.skillsColumn2 || []).join(', ')} 
                  onChange={(e) => setResumeData(prev => ({ ...prev, skillsColumn2: e.target.value.split(',').map(s => s.trim()) }))} 
                />
                {(resumeData.skillsColumn2 || []).length > 0 && <CheckCircle2 size={18} className="input-check-icon green-check" />}
              </div>
            </div>
          </div>
        );

      case 'academics':
        return (
          <div className="section-form-stack">
            {resumeData.academics.map((edu, idx) => (
              <div key={edu.id} className="entry-card-box">
                <div className="entry-card-header">
                  <strong>Education #{idx + 1}</strong>
                  {resumeData.academics.length > 1 && (
                    <button 
                      type="button" 
                      className="remove-entry-btn"
                      onClick={() => handleRemoveAcademic(edu.id)}
                    >
                      <Trash2 size={15} /> Remove
                    </button>
                  )}
                </div>
                <div className="section-form-grid">
                  <div className="form-field-group">
                    <label className="field-label-clean">Institution Name</label>
                    <input 
                      type="text" 
                      className="clean-input-field" 
                      value={edu.institution} 
                      onChange={(e) => {
                        const val = e.target.value;
                        setResumeData(prev => {
                          const newAcad = [...prev.academics];
                          newAcad[idx].institution = val;
                          return { ...prev, academics: newAcad };
                        });
                      }}
                    />
                  </div>
                  <div className="form-field-group">
                    <label className="field-label-clean">Location</label>
                    <input 
                      type="text" 
                      className="clean-input-field" 
                      value={edu.location} 
                      onChange={(e) => {
                        const val = e.target.value;
                        setResumeData(prev => {
                          const newAcad = [...prev.academics];
                          newAcad[idx].location = val;
                          return { ...prev, academics: newAcad };
                        });
                      }}
                    />
                  </div>
                  <div className="form-field-group">
                    <label className="field-label-clean">Degree / Program</label>
                    <input 
                      type="text" 
                      className="clean-input-field" 
                      value={edu.degree} 
                      onChange={(e) => {
                        const val = e.target.value;
                        setResumeData(prev => {
                          const newAcad = [...prev.academics];
                          newAcad[idx].degree = val;
                          return { ...prev, academics: newAcad };
                        });
                      }}
                    />
                  </div>
                  <div className="form-field-group">
                    <label className="field-label-clean">Duration</label>
                    <input 
                      type="text" 
                      className="clean-input-field" 
                      value={edu.duration} 
                      onChange={(e) => {
                        const val = e.target.value;
                        setResumeData(prev => {
                          const newAcad = [...prev.academics];
                          newAcad[idx].duration = val;
                          return { ...prev, academics: newAcad };
                        });
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
            <button type="button" className="add-entry-btn" onClick={handleAddAcademic}>
              <Plus size={16} /> Add Education
            </button>
          </div>
        );

      case 'projects':
        return (
          <div className="section-form-stack">
            {resumeData.projects.map((proj, idx) => (
              <div key={proj.id} className="entry-card-box">
                <div className="entry-card-header">
                  <strong>Project #{idx + 1}</strong>
                  {resumeData.projects.length > 1 && (
                    <button 
                      type="button" 
                      className="remove-entry-btn"
                      onClick={() => handleRemoveProject(proj.id)}
                    >
                      <Trash2 size={15} /> Remove
                    </button>
                  )}
                </div>
                <div className="section-form-grid">
                  <div className="form-field-group full-width-field">
                    <label className="field-label-clean">Project Title</label>
                    <input 
                      type="text" 
                      className="clean-input-field" 
                      value={proj.title} 
                      onChange={(e) => {
                        const val = e.target.value;
                        setResumeData(prev => {
                          const newProj = [...prev.projects];
                          newProj[idx].title = val;
                          return { ...prev, projects: newProj };
                        });
                      }}
                    />
                  </div>
                  <div className="form-field-group">
                    <label className="field-label-clean">Category / Subtitle</label>
                    <input 
                      type="text" 
                      className="clean-input-field" 
                      value={proj.subtitle} 
                      onChange={(e) => {
                        const val = e.target.value;
                        setResumeData(prev => {
                          const newProj = [...prev.projects];
                          newProj[idx].subtitle = val;
                          return { ...prev, projects: newProj };
                        });
                      }}
                    />
                  </div>
                  <div className="form-field-group">
                    <label className="field-label-clean">Duration & Role</label>
                    <input 
                      type="text" 
                      className="clean-input-field" 
                      value={proj.duration} 
                      onChange={(e) => {
                        const val = e.target.value;
                        setResumeData(prev => {
                          const newProj = [...prev.projects];
                          newProj[idx].duration = val;
                          return { ...prev, projects: newProj };
                        });
                      }}
                    />
                  </div>
                  <div className="form-field-group full-width-field">
                    <label className="field-label-clean">Project Description</label>
                    <textarea 
                      rows={3} 
                      className="clean-textarea-field" 
                      value={proj.description} 
                      onChange={(e) => {
                        const val = e.target.value;
                        setResumeData(prev => {
                          const newProj = [...prev.projects];
                          newProj[idx].description = val;
                          return { ...prev, projects: newProj };
                        });
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
            <button type="button" className="add-entry-btn" onClick={handleAddProject}>
              <Plus size={16} /> Add Project
            </button>
          </div>
        );

      case 'hobbies':
        return (
          <div className="section-form-stack">
            <label className="field-label-clean">Hobbies & Personal Interests (Comma separated)</label>
            <div className="input-with-check-box">
              <input 
                type="text" 
                className="clean-input-field" 
                value={(resumeData.hobbies || []).join(', ')} 
                onChange={(e) => setResumeData(prev => ({ ...prev, hobbies: e.target.value.split(',').map(s => s.trim()) }))} 
              />
              {(resumeData.hobbies || []).length > 0 && <CheckCircle2 size={18} className="input-check-icon green-check" />}
            </div>
          </div>
        );

      case 'fieldOfInterest':
        return (
          <div className="section-form-stack">
            <label className="field-label-clean">Fields of Interest & Specializations (Comma separated)</label>
            <div className="input-with-check-box">
              <input 
                type="text" 
                className="clean-input-field" 
                value={(resumeData.fieldOfInterest || []).join(', ')} 
                onChange={(e) => setResumeData(prev => ({ ...prev, fieldOfInterest: e.target.value.split(',').map(s => s.trim()) }))} 
              />
              {(resumeData.fieldOfInterest || []).length > 0 && <CheckCircle2 size={18} className="input-check-icon green-check" />}
            </div>
          </div>
        );

      case 'languages':
        return (
          <div className="section-form-stack">
            <label className="field-label-clean">Languages Spoken & Written (Comma separated)</label>
            <div className="input-with-check-box">
              <input 
                type="text" 
                className="clean-input-field" 
                value={(resumeData.languages || []).join(', ')} 
                onChange={(e) => setResumeData(prev => ({ ...prev, languages: e.target.value.split(',').map(s => s.trim()) }))} 
              />
              {(resumeData.languages || []).length > 0 && <CheckCircle2 size={18} className="input-check-icon green-check" />}
            </div>
          </div>
        );

      case 'experience':
        return (
          <div className="section-form-stack">
            {(resumeData.experience || []).map((exp, idx) => (
              <div key={exp.id || idx} className="entry-card-box">
                <div className="entry-card-header">
                  <strong>Experience #{idx + 1}</strong>
                  {(resumeData.experience || []).length > 1 && (
                    <button 
                      type="button" 
                      className="remove-entry-btn"
                      onClick={() => handleRemoveExperience(exp.id)}
                    >
                      <Trash2 size={15} /> Remove
                    </button>
                  )}
                </div>
                <div className="section-form-grid">
                  <div className="form-field-group">
                    <label className="field-label-clean">Role / Title</label>
                    <input 
                      type="text" 
                      className="clean-input-field" 
                      value={exp.role || ''} 
                      onChange={(e) => {
                        const val = e.target.value;
                        setResumeData(prev => {
                          const newExp = [...(prev.experience || [])];
                          newExp[idx] = { ...newExp[idx], role: val };
                          return { ...prev, experience: newExp };
                        });
                      }}
                    />
                  </div>
                  <div className="form-field-group">
                    <label className="field-label-clean">Company Name</label>
                    <input 
                      type="text" 
                      className="clean-input-field" 
                      value={exp.company || ''} 
                      onChange={(e) => {
                        const val = e.target.value;
                        setResumeData(prev => {
                          const newExp = [...(prev.experience || [])];
                          newExp[idx] = { ...newExp[idx], company: val };
                          return { ...prev, experience: newExp };
                        });
                      }}
                    />
                  </div>
                  <div className="form-field-group full-width-field">
                    <label className="field-label-clean">Duration</label>
                    <input 
                      type="text" 
                      className="clean-input-field" 
                      value={exp.duration || ''} 
                      onChange={(e) => {
                        const val = e.target.value;
                        setResumeData(prev => {
                          const newExp = [...(prev.experience || [])];
                          newExp[idx] = { ...newExp[idx], duration: val };
                          return { ...prev, experience: newExp };
                        });
                      }}
                    />
                  </div>
                  <div className="form-field-group full-width-field">
                    <label className="field-label-clean">Key Responsibilities &amp; Highlights (One per line)</label>
                    <textarea 
                      rows={3} 
                      className="clean-textarea-field" 
                      value={Array.isArray(exp.details) ? exp.details.join('\n') : (exp.details || '')} 
                      onChange={(e) => {
                        const val = e.target.value;
                        setResumeData(prev => {
                          const newExp = [...(prev.experience || [])];
                          newExp[idx] = { ...newExp[idx], details: val.split('\n') };
                          return { ...prev, experience: newExp };
                        });
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
            <button type="button" className="add-entry-btn" onClick={handleAddExperience}>
              <Plus size={16} /> Add Experience
            </button>
          </div>
        );

      case 'achievements':
        return (
          <div className="section-form-stack">
            <label className="field-label-clean">Key Achievements & Honors (One per line)</label>
            <div className="input-with-check-box">
              <textarea 
                rows={5} 
                className="clean-textarea-field" 
                value={(resumeData.achievements || []).join('\n')} 
                onChange={(e) => setResumeData(prev => ({ ...prev, achievements: e.target.value.split('\n') }))} 
              />
              {(resumeData.achievements || []).length > 0 && <CheckCircle2 size={18} className="input-check-icon green-check top-check" />}
            </div>
          </div>
        );

      case 'extracurricular':
        return (
          <div className="section-form-stack">
            <label className="field-label-clean">Extracurricular Activities & Leadership (One per line)</label>
            <div className="input-with-check-box">
              <textarea 
                rows={5} 
                className="clean-textarea-field" 
                value={(resumeData.extracurricular || []).join('\n')} 
                onChange={(e) => setResumeData(prev => ({ ...prev, extracurricular: e.target.value.split('\n') }))} 
              />
              {(resumeData.extracurricular || []).length > 0 && <CheckCircle2 size={18} className="input-check-icon green-check top-check" />}
            </div>
          </div>
        );

      case 'certifications':
        return (
          <div className="section-form-stack">
            {resumeData.certifications.map((cert, idx) => (
              <div key={cert.id} className="entry-card-box">
                <div className="entry-card-header">
                  <strong>Certification #{idx + 1}</strong>
                  {resumeData.certifications.length > 1 && (
                    <button 
                      type="button" 
                      className="remove-entry-btn"
                      onClick={() => handleRemoveCertification(cert.id)}
                    >
                      <Trash2 size={15} /> Remove
                    </button>
                  )}
                </div>
                <div className="section-form-grid">
                  <div className="form-field-group full-width-field">
                    <label className="field-label-clean">Certification Name / Course Title</label>
                    <input 
                      type="text" 
                      className="clean-input-field" 
                      value={cert.title} 
                      onChange={(e) => {
                        const val = e.target.value;
                        setResumeData(prev => {
                          const newCerts = [...prev.certifications];
                          newCerts[idx].title = val;
                          return { ...prev, certifications: newCerts };
                        });
                      }}
                    />
                  </div>
                  <div className="form-field-group">
                    <label className="field-label-clean">Issuing Organization / Platform</label>
                    <input 
                      type="text" 
                      className="clean-input-field" 
                      value={cert.issuer} 
                      onChange={(e) => {
                        const val = e.target.value;
                        setResumeData(prev => {
                          const newCerts = [...prev.certifications];
                          newCerts[idx].issuer = val;
                          return { ...prev, certifications: newCerts };
                        });
                      }}
                    />
                  </div>
                  <div className="form-field-group">
                    <label className="field-label-clean">Year / Completion Date</label>
                    <input 
                      type="text" 
                      className="clean-input-field" 
                      value={cert.date} 
                      onChange={(e) => {
                        const val = e.target.value;
                        setResumeData(prev => {
                          const newCerts = [...prev.certifications];
                          newCerts[idx].date = val;
                          return { ...prev, certifications: newCerts };
                        });
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
            <button type="button" className="add-entry-btn" onClick={handleAddCertification}>
              <Plus size={16} /> Add Certification
            </button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <main className="resume-builder-page">
      <Header />

      <div className="resume-page-layout">
        {/* Main Content Area */}
        <section className="resume-main-content">
          {/* Header & Step Progress Bar */}
          <div className="resume-title-header glass-card">
            <div className="title-row" style={{ justifyContent: 'center', width: '100%', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Sparkles className="orange-text" size={20} />
                <h1 className="resume-heading">Resume Builder</h1>
                <Sparkles className="orange-text" size={20} />
              </div>
            </div>
            <p className="resume-subheading">
              Create a professional resume that gets you hired
            </p>

            {/* 4 Steps Tracker */}
            <div className="steps-tracker">
              <div className="step-item active">
                <div className="step-badge orange-badge">
                  <FileText size={15} />
                </div>
                <span className="step-label orange-text">Choose Template</span>
              </div>

              <div className="step-line dotted"></div>

              <div className="step-item">
                <div className="step-badge dark-badge">
                  <FileCode size={15} />
                </div>
                <span className="step-label">Add / Upload Resume</span>
              </div>

              <div className="step-line dotted"></div>

              <div className="step-item">
                <div className="step-badge dark-badge">
                  <Lock size={15} />
                </div>
                <span className="step-label">Generate Resume</span>
              </div>

              <div className="step-line dotted"></div>

              <div className="step-item">
                <div className="step-badge dark-badge">
                  <Download size={15} />
                </div>
                <span className="step-label">Download Resume</span>
              </div>
            </div>
          </div>

          {/* Main Action Hub Card (When Template Gallery is not open) */}
          {!showTemplateGallery ? (
            <div className="section-block glass-card glow-card-orange" style={{ padding: '32px 24px', textAlign: 'center' }}>
              <h2 className="block-title" style={{ fontSize: '1.45rem', marginBottom: '8px' }}>
                How would you like to build your resume?
              </h2>
              <p className="block-subtitle" style={{ marginBottom: '28px' }}>
                Choose AI-assisted generation or select a professional template to customize manually.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', maxWidth: '760px', margin: '0 auto' }}>
                {/* Option 1: AI Generator Wizard */}
                <div 
                  className="glass-card" 
                  onClick={handleOpenAIWizard}
                  style={{
                    padding: '24px',
                    borderRadius: '14px',
                    border: '1px solid rgba(255, 107, 0, 0.3)',
                    background: 'rgba(255, 107, 0, 0.05)',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '16px'
                  }}
                >
                  <div style={{ width: '52px', height: '52px', borderRadius: '50%', background: 'rgba(255, 107, 0, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Zap className="orange-text" size={26} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.08rem', fontWeight: '700', marginBottom: '6px', color: 'var(--text-primary)' }}>
                      AI Resume Wizard
                    </h3>
                    <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: 0 }}>
                      Answer quick role &amp; skills questions to synthesize tailored ATS bullet points with Gemini AI.
                    </p>
                  </div>
                  <button className="btn-orange-gradient" style={{ width: '100%', padding: '10px', borderRadius: '8px', fontWeight: '700', fontSize: '0.88rem', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                    <Zap size={16} /> Start AI Wizard
                  </button>
                </div>

                {/* Option 2: Choose & Build with Template */}
                <div 
                  className="glass-card" 
                  onClick={() => setShowTemplateGallery(true)}
                  style={{
                    padding: '24px',
                    borderRadius: '14px',
                    border: '1px solid rgba(255, 107, 0, 0.3)',
                    background: 'rgba(255, 107, 0, 0.05)',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '16px'
                  }}
                >
                  <div style={{ width: '52px', height: '52px', borderRadius: '50%', background: 'rgba(255, 107, 0, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <FileText className="orange-text" size={26} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.08rem', fontWeight: '700', marginBottom: '6px', color: 'var(--text-primary)' }}>
                      Manual Template Builder
                    </h3>
                    <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: 0 }}>
                      Browse all 30+ resume templates (ATS, Modern, Academic) and edit sections directly.
                    </p>
                  </div>
                  <button className="btn-orange-gradient" style={{ width: '100%', padding: '10px', borderRadius: '8px', fontWeight: '700', fontSize: '0.88rem', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                    <FileText size={16} /> Choose Template
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Section 1: Choose Your Resume Template Gallery View */
            <div className="section-block glass-card">
              <div className="section-top-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <button 
                    className="panel-pr-btn" 
                    onClick={() => setShowTemplateGallery(false)}
                    style={{ padding: '8px 14px', borderRadius: '8px', fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}
                  >
                    <ArrowLeft size={16} /> Back
                  </button>
                  <div>
                    <h2 className="block-title" style={{ margin: 0 }}>Choose Your Resume Template</h2>
                    <p className="block-subtitle" style={{ margin: 0 }}>Select a professional layout tailored to your career goals.</p>
                  </div>
                </div>

              </div>

              {/* Category Filter Tabs */}
              <div className="category-scroll-wrapper" style={{ marginTop: '20px' }}>
                <div className="template-category-filters" id="categoryFiltersTrack">
                  {categoryFilters.map((cat) => (
                    <button
                      key={cat.id}
                      className={`category-filter-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                      onClick={() => setSelectedCategory(cat.id)}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
                <button 
                  className="category-scroll-arrow-btn" 
                  onClick={() => {
                    const el = document.getElementById('categoryFiltersTrack');
                    if (el) el.scrollBy({ left: 160, behavior: 'smooth' });
                  }}
                  title="Scroll categories"
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              {/* Template Cards Grid */}
              <div className={`templates-grid-box ${viewMode === 'row' ? 'row-mode' : ''}`}>
                {filteredTemplates.map((tmpl) => {
                  const isSelected = selectedTemplate === tmpl.id;
                  return (
                    <div 
                      key={tmpl.id} 
                      className={`template-card-item ${isSelected ? 'selected' : ''}`}
                      onClick={() => {
                        setSelectedTemplate(tmpl.id);
                        openOverviewWorkspace();
                      }}
                    >
                      <div className="template-preview-container">
                        {tmpl.badge && <span className="template-badge-pill">{tmpl.badge}</span>}
                        {isSelected && (
                          <div className="selected-check-badge">
                            <Check size={13} /> Active
                          </div>
                        )}
                        
                        <div className="mini-template-crop-wrap">
                          <ResumeTemplateRenderer templateId={tmpl.id} data={resumeData} isThumbnail={true} />
                        </div>
                      </div>

                      <div className="template-info-box">
                        <div className="template-name-title">{tmpl.name}</div>
                        <p className="template-desc-text">{tmpl.description}</p>
                      </div>

                      <button 
                        className={`use-template-btn ${isSelected ? 'active-btn' : ''}`}
                        onClick={(e) => { 
                          e.stopPropagation();
                          setSelectedTemplate(tmpl.id); 
                          openOverviewWorkspace(); 
                        }}
                      >
                        <FileText size={15} />
                        <span>Build with Selected Template</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
          {/* ATS Checking Score Card at Bottom */}
          {(() => {
            const ats = calculateATSMetrics(resumeData);
            return (
              <div className="ats-score-banner-card glass-card glow-card-orange" style={{ marginTop: '28px', width: '100%' }}>
                <div className="ats-banner-header">
                  <div className="ats-badge-pill">
                    <Sparkles size={14} className="orange-text pulse-glow" />
                    <span>AI RESUME ANALYZER • REAL-TIME ATS DETECTION</span>
                  </div>
                </div>

                <div className="ats-banner-content">
                  <div className="ats-info-col">
                    <h3 className="ats-banner-title">ATS Resume Health Score</h3>
                    <p className="ats-banner-sub">
                      Real-time AI detection based on contact details, summary keyword density, technical skills count, projects, and education completeness.
                    </p>

                    <div className="ats-metrics-chips">
                      <div className="ats-chip green-chip">
                        <Check size={13} />
                        <span>Keywords: {ats.keywordsScore}%</span>
                      </div>
                      <div className="ats-chip cyan-chip">
                        <Target size={13} />
                        <span>Formatting: {ats.formatScore}%</span>
                      </div>
                    </div>
                  </div>

                  <div className="ats-gauge-wrapper">
                    <div className="ats-gauge-container">
                      <svg className="ats-gauge-svg" viewBox="0 0 100 100">
                        <circle className="gauge-bg" cx="50" cy="50" r="40" />
                        <circle 
                          className="gauge-fill-animated" 
                          cx="50" 
                          cy="50" 
                          r="40" 
                          style={{ strokeDasharray: 251, strokeDashoffset: 251 - (251 * ats.totalScore) / 100, stroke: ats.statusColor }}
                        />
                      </svg>
                      <div className="gauge-text">
                        <span className="gauge-number">{ats.totalScore}<span className="gauge-percent">%</span></span>
                        <span className="gauge-status-tag" style={{ color: ats.statusColor }}>{ats.statusTag}</span>
                      </div>
                    </div>
                  </div>

                  <div className="ats-action-col" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    <button className="btn-orange-gradient ats-boost-btn" onClick={() => navigate('/ats-analyzer')}>
                      <Sparkles size={14} /> Open ATS Resume Analyzer
                    </button>
                    <button className="panel-pr-btn" onClick={() => setShowSuggestionsPanel(true)} style={{ borderRadius: '8px', padding: '10px 16px', fontSize: '0.86rem', fontWeight: '600', border: '1px solid #ff6b00', color: '#ff6b00' }}>
                      <Lightbulb size={14} /> 💡 AI Suggestions
                    </button>
                    <button className="panel-pr-btn" onClick={openOverviewWorkspace} style={{ borderRadius: '8px', padding: '10px 16px', fontSize: '0.86rem', fontWeight: '600' }}>
                      <Edit3 size={14} /> Edit & Boost Score
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}
        </section>
      </div>

      {/* FULLSCREEN WORKSPACE OVERLAY */}
      {isPreviewOpen && (
        <div className="resume-editor-overlay">
          {/* Top Bar Navigation */}
          <div className="editor-top-nav-bar">
            {/* Desktop Nav Left */}
            <div className="editor-nav-left desktop-only-nav">
              <button 
                className="section-back-btn" 
                onClick={() => setIsPreviewOpen(false)}
              >
                <ArrowLeft size={16} /> Back to Gallery
              </button>

              <div className="editor-logo-badge" onClick={() => setIsPreviewOpen(false)}>
                <Sparkles size={18} className="orange-text" />
                <span className="editor-app-title">
                  {currentTemplateObj.name} Layout
                </span>
              </div>
            </div>

            {/* Desktop Nav Center Pills */}
            <div className="editor-nav-center desktop-only-nav">
              {!isFromAI && (
                <>
                  <button 
                    className={`mode-pill-btn ${workspaceView === 'overview' ? 'active' : ''}`}
                    onClick={() => setWorkspaceView('overview')}
                  >
                    📋 13 Sections List
                  </button>

                  <button 
                    className={`mode-pill-btn ${workspaceView === 'editor' ? 'active' : ''}`}
                    onClick={() => setWorkspaceView('editor')}
                  >
                    ✍️ Section Form Editor
                  </button>
                </>
              )}

              <button 
                className={`mode-pill-btn ${workspaceView === 'direct' ? 'active' : ''}`}
                onClick={() => setWorkspaceView('direct')}
              >
                📝 Word Direct Edit
              </button>
            </div>

            {/* Desktop Nav Right */}
            <div className="editor-nav-right desktop-only-nav">
              {!isFromAI && (
                <button 
                  className="panel-pr-btn" 
                  onClick={() => setShowTemplatePicker(true)}
                >
                  Change Template
                </button>
              )}

              <button className="top-nav-action-btn download-btn" onClick={handlePrintDownload} title="Download Resume PDF">
                <Download size={16} />
                <span>Download PDF</span>
              </button>

              <button className="editor-close-btn" onClick={() => setIsPreviewOpen(false)} title="Close Workspace">
                <X size={22} />
              </button>
            </div>

            {/* MOBILE ONLY TOP BAR: Back + Template Name + 3-Lines Menu (=) */}
            <div className="mobile-only-nav-header mobile-only-nav">
              <button 
                className="section-back-btn" 
                onClick={() => setIsPreviewOpen(false)}
                style={{ padding: '6px 12px', fontSize: '0.8rem' }}
              >
                <ArrowLeft size={14} /> Back
              </button>

              <div className="mobile-header-title-chip" style={{ display: 'flex', alignItems: 'center', gap: '6px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                <Sparkles size={16} className="orange-text" />
                <strong style={{ color: '#ffffff', fontSize: '0.85rem' }}>{currentTemplateObj.name}</strong>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button 
                  className="mobile-hamburger-btn" 
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  title="Open Menu Options"
                >
                  {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
              </div>
            </div>
          </div>

          {/* MOBILE POPUP DROPDOWN MENU (Triggered by 3-lines = button) */}
          {mobileMenuOpen && (
            <div className="mobile-menu-dropdown-backdrop" onClick={() => setMobileMenuOpen(false)}>
              <div className="mobile-menu-dropdown-card" onClick={(e) => e.stopPropagation()}>
                <div className="mobile-menu-header">
                  <strong>Menu Options & Tools</strong>
                  <button className="editor-close-btn" onClick={() => setMobileMenuOpen(false)}>
                    <X size={18} />
                  </button>
                </div>

                <div className="mobile-menu-items">
                  <button 
                    className={`mobile-menu-item ${workspaceView === 'paper' ? 'active' : ''}`}
                    onClick={() => { setWorkspaceView('paper'); setMobileMenuOpen(false); }}
                  >
                    <Eye size={18} className="orange-text" />
                    <span>👁️ Full Resume Preview Sheet</span>
                  </button>

                  {!isFromAI && (
                    <>
                      <button 
                        className={`mobile-menu-item ${workspaceView === 'overview' ? 'active' : ''}`}
                        onClick={() => { setWorkspaceView('overview'); setMobileMenuOpen(false); }}
                      >
                        <FileText size={18} className="orange-text" />
                        <span>📋 13 Sections List Page</span>
                      </button>

                      <button 
                        className={`mobile-menu-item ${workspaceView === 'editor' ? 'active' : ''}`}
                        onClick={() => { setWorkspaceView('editor'); setMobileMenuOpen(false); }}
                      >
                        <Edit3 size={18} className="orange-text" />
                        <span>✍️ Section Form Editor</span>
                      </button>
                    </>
                  )}

                  <button 
                    className={`mobile-menu-item ${workspaceView === 'direct' ? 'active' : ''}`}
                    onClick={() => { setWorkspaceView('direct'); setMobileMenuOpen(false); }}
                  >
                    <Sparkles size={18} className="orange-text" />
                    <span>📝 Word Direct Edit Mode</span>
                  </button>

                  <div style={{ height: '1px', background: '#334155', margin: '4px 0' }} />

                  {!isFromAI && (
                    <button 
                      className="mobile-menu-item"
                      onClick={() => { setShowTemplatePicker(true); setMobileMenuOpen(false); }}
                    >
                      <FileCode size={18} className="orange-text" />
                      <span>📄 Change Resume Template</span>
                    </button>
                  )}

                  <button 
                    className="mobile-menu-item btn-orange-gradient-item"
                    onClick={() => { handlePrintDownload(); setMobileMenuOpen(false); }}
                  >
                    <Download size={18} />
                    <span>⬇️ Download PDF Resume</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* SPLIT WORKSPACE: LEFT EDITOR PANEL & RIGHT PAPER PREVIEW */}
          <div className={`editor-split-layout mode-${workspaceView}`}>
            {/* LEFT SIDE PANEL */}
            <div className="editor-sidebar-panel">
              {/* MOBILE QUICK BAR TO RETURN TO PREVIEW */}
              <div className="mobile-only-nav" style={{ padding: '10px 16px', background: '#fff7ed', borderBottom: '1px solid #ffedd5', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8rem', color: '#c2410c', fontWeight: '600' }}>Editing Resume Data</span>
                <button 
                  className="btn-orange-gradient" 
                  style={{ padding: '4px 12px', fontSize: '0.78rem', borderRadius: '6px' }}
                  onClick={() => setWorkspaceView('paper')}
                >
                  <Eye size={14} /> Full Resume Preview
                </button>
              </div>

              {/* VIEW 1: 13 SECTIONS LIST OVERVIEW */}
              {(!isFromAI && (workspaceView === 'overview' || workspaceView === 'paper')) && (
                <div className="sections-overview-container">
                  <div className="overview-header">
                    <h3>Resume Sections ({sectionsList.length})</h3>
                    <p>Select any section below to edit content and fields.</p>
                  </div>

                  <div className="sections-list-stack">
                    {sectionsList.map((sec) => {
                      const isCurrent = activeSection === sec.id;
                      return (
                        <div 
                          key={sec.id}
                          className={`section-item-card ${isCurrent ? 'active' : ''}`}
                          onClick={() => handleSelectSectionFromOverview(sec.id)}
                        >
                          <div className="sec-left">
                            <span className="sec-num">{sec.num}</span>
                            <strong className="sec-name">{sec.name}</strong>
                          </div>
                          <button className="sec-edit-btn">
                            <Edit3 size={14} /> Edit
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* VIEW 2: ACTIVE SECTION FORM INPUT FIELDS */}
              {(!isFromAI && workspaceView === 'editor') && (
                <div className="section-form-editor-container">
                  <div className="form-editor-header">
                    <button className="back-overview-link" onClick={handleBackToOverview}>
                      <ArrowLeft size={14} /> Back to 13 Sections List
                    </button>
                    <h2>{sectionMetaMap[activeSection]?.title || 'Edit Section'}</h2>
                    <p>{sectionMetaMap[activeSection]?.subtitle || 'Update your details below'}</p>
                  </div>

                  <div className="form-card-scroll-body">
                    {renderSectionFormCard()}
                  </div>

                  <div className="form-editor-footer">
                    <button className="btn-outline-action" onClick={handleBackToOverview} style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '0.86rem' }}>
                      Back to Sections
                    </button>
                    <button className="btn-orange-gradient" onClick={handleSaveAndNext} style={{ padding: '8px 20px', borderRadius: '8px', fontSize: '0.86rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                      Save & Next Section <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              )}

              {/* VIEW 3: WORD DIRECT PAPER EDIT HELP NOTICE */}
              {workspaceView === 'direct' && (
                <div className="sections-overview-container">
                  <div className="overview-header">
                    <h3>Direct Paper Editor Mode</h3>
                    <p>Click anywhere directly on the resume paper sheet to type and edit text in real-time.</p>
                  </div>
                  {!isFromAI && (
                    <button className="btn-orange-gradient" style={{ marginTop: '12px', padding: '10px 16px', borderRadius: '8px', fontSize: '0.86rem' }} onClick={() => setWorkspaceView('overview')}>
                      Switch to Section Form Inputs
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* RIGHT SIDE PANEL: LIVE INTERACTIVE PAPER PREVIEW */}
            <div className="editor-paper-preview-panel">
              <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                {/* Floating Mobile Banner on Top of Paper */}
                <div className="mobile-only-nav" style={{ width: '100%', maxWidth: '840px', marginBottom: '12px', background: '#ffffff', padding: '10px 16px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Eye size={16} className="orange-text" />
                    <strong style={{ fontSize: '0.84rem', color: '#1e293b' }}>Full Resume Preview</strong>
                  </div>
                  {!isFromAI && (
                    <button 
                      className="btn-orange-gradient" 
                      style={{ padding: '6px 14px', fontSize: '0.78rem', borderRadius: '6px', fontWeight: '700' }}
                      onClick={() => setWorkspaceView('overview')}
                    >
                      📋 Edit 13 Sections
                    </button>
                  )}
                </div>

                <div 
                  className="paper-sheet-wrap"
                  contentEditable={workspaceView === 'direct'}
                  suppressContentEditableWarning={true}
                  style={{ outline: workspaceView === 'direct' ? '2px dashed #ff6b00' : 'none' }}
                >
                  {renderResumeDocContent()}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}


      {/* TEMPLATE PICKER OVERLAY MODAL */}
      {showTemplatePicker && (
        <div className="template-picker-modal-backdrop" onClick={() => setShowTemplatePicker(false)}>
          <div className="template-picker-modal-card glass-card" onClick={(e) => e.stopPropagation()}>
            <div className="template-picker-header">
              <h3>Change Resume Template</h3>
              <button className="editor-close-btn" onClick={() => setShowTemplatePicker(false)}>
                <X size={20} />
              </button>
            </div>

            <div className="category-scroll-wrapper" style={{ margin: '10px 0 16px 0' }}>
              <div className="template-category-filters" id="modalCategoryFiltersTrack">
                {categoryFilters.map((cat) => (
                  <button
                    key={cat.id}
                    className={`category-filter-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(cat.id)}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
              <button 
                className="category-scroll-arrow-btn" 
                onClick={() => {
                  const el = document.getElementById('modalCategoryFiltersTrack');
                  if (el) el.scrollBy({ left: 160, behavior: 'smooth' });
                }}
                title="Scroll categories"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <div className="template-picker-grid">
              {filteredTemplates.map((t) => (
                <div 
                  key={t.id} 
                  className={`template-picker-item ${selectedTemplate === t.id ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedTemplate(t.id);
                    setShowTemplatePicker(false);
                  }}
                >
                  <div className="mini-tmpl-preview">
                    <ResumeTemplateRenderer templateId={t.id} data={resumeData} isThumbnail={true} />
                  </div>
                  <span className="picker-tmpl-name">{t.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ZOOMED PREVIEW MODAL */}
      {isZoomed && (
        <div className="resume-modal-backdrop" onClick={() => setIsZoomed(false)}>
          <div className="resume-modal-container" onClick={(e) => e.stopPropagation()}>
            <div className="modal-top-bar">
              <div className="modal-title-box">
                <h2>Full Resume Preview - {currentTemplateObj.name}</h2>
              </div>
              <button className="modal-close-btn" onClick={() => setIsZoomed(false)}>
                <X size={22} />
              </button>
            </div>
            <div className="modal-scroll-body">
              {renderResumeDocContent()}
            </div>
          </div>
        </div>
      )}

      {/* AI ATS AUDIT & TARGET ROLE SCAN MODAL */}
      {showATSScanModal && (
        <div className="template-picker-modal-backdrop" onClick={() => setShowATSScanModal(false)}>
          <div className="template-picker-modal-card glass-card" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '620px', width: '92%' }}>
            <div className="template-picker-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Sparkles className="orange-text" size={20} />
                <h3 style={{ margin: 0, fontSize: '1.15rem' }}>AI ATS Target Role Search & Audit</h3>
              </div>
              <button className="editor-close-btn" onClick={() => setShowATSScanModal(false)}>
                <X size={20} />
              </button>
            </div>

            <div style={{ padding: '20px 0 10px 0' }}>
              <label style={{ fontSize: '0.88rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '8px', display: 'block' }}>
                Search or Enter Your Target Job Role:
              </label>
              
              <div style={{ display: 'flex', gap: '8px', marginBottom: '14px' }}>
                <input 
                  type="text" 
                  className="clean-input-field" 
                  placeholder="e.g. Software Engineer, Full Stack Developer, Data Scientist..." 
                  value={atsTargetRole}
                  onChange={(e) => setAtsTargetRole(e.target.value)}
                  style={{ flex: 1, padding: '10px 14px', borderRadius: '8px' }}
                />
                <button 
                  className="btn-orange-gradient" 
                  onClick={() => handleExecuteATSScan(atsTargetRole)}
                  disabled={isScanningATS}
                  style={{ padding: '10px 18px', borderRadius: '8px', fontWeight: '700', fontSize: '0.88rem', whiteSpace: 'nowrap' }}
                >
                  {isScanningATS ? 'Scanning...' : 'Scan ATS Score'}
                </button>
              </div>

              {/* Quick Role Suggestions */}
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '20px' }}>
                {['Software Engineer', 'Full Stack Developer', 'Frontend Developer', 'Backend Engineer', 'Data Scientist / ML'].map((role) => (
                  <button 
                    key={role}
                    onClick={() => {
                      setAtsTargetRole(role);
                      handleExecuteATSScan(role);
                    }}
                    style={{
                      fontSize: '0.78rem',
                      padding: '5px 12px',
                      borderRadius: '14px',
                      background: atsTargetRole === role ? '#ff6b00' : '#f1f5f9',
                      color: atsTargetRole === role ? '#ffffff' : '#334155',
                      border: '1px solid #cbd5e1',
                      cursor: 'pointer',
                      fontWeight: '600',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {role}
                  </button>
                ))}
              </div>

              {/* Scanning Spinner */}
              {isScanningATS && (
                <div style={{ textAlign: 'center', padding: '30px 0' }}>
                  <Sparkles className="orange-text spin-animation" size={36} />
                  <p style={{ marginTop: '12px', fontSize: '0.9rem', color: '#4b5563', fontWeight: '600' }}>
                    Scanning your active resume content against ATS keywords for <strong>{atsTargetRole}</strong>...
                  </p>
                </div>
              )}

              {/* Scan Audit Results Report */}
              {!isScanningATS && scanAuditReport && (
                <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '18px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                    <div>
                      <h4 style={{ margin: 0, fontSize: '1.05rem', color: '#0f172a' }}>Role: {scanAuditReport.role}</h4>
                      <p style={{ margin: 0, fontSize: '0.82rem', color: '#64748b' }}>Detected Resume ATS Audit Report</p>
                    </div>
                    <div style={{ fontSize: '1.6rem', fontWeight: '800', color: scanAuditReport.score >= 85 ? '#10b981' : '#ff6b00' }}>
                      {scanAuditReport.score}%
                    </div>
                  </div>

                  <div style={{ marginBottom: '14px' }}>
                    <div style={{ fontSize: '0.82rem', fontWeight: '700', color: '#10b981', marginBottom: '6px' }}>✓ Matched Keywords Found in Resume:</div>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {scanAuditReport.matched.map((m, i) => (
                        <span key={i} style={{ background: '#dcfce7', color: '#166534', padding: '4px 10px', borderRadius: '6px', fontSize: '0.78rem', fontWeight: '600' }}>
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>

                  {scanAuditReport.missing.length > 0 && (
                    <div style={{ marginBottom: '14px' }}>
                      <div style={{ fontSize: '0.82rem', fontWeight: '700', color: '#d97706', marginBottom: '6px' }}>+ Suggested Keywords to Add:</div>
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        {scanAuditReport.missing.map((m, i) => (
                          <span key={i} style={{ background: '#fff7ed', color: '#c2410c', border: '1px solid #ffedd5', padding: '4px 10px', borderRadius: '6px', fontSize: '0.78rem', fontWeight: '600' }}>
                            + {m}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', padding: '12px 14px', borderRadius: '8px', fontSize: '0.84rem', color: '#334155' }}>
                    <strong>AI Recommendation:</strong> {scanAuditReport.recommendation}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Dynamic Toast Notification for AI Suggestions */}
      {suggestionToast && (
        <div style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          zIndex: 99999,
          background: '#0f172a',
          color: '#ffffff',
          padding: '12px 20px',
          borderRadius: '10px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          fontSize: '0.9rem',
          fontWeight: '600'
        }}>
          <CheckCircle2 size={18} style={{ color: '#10b981' }} />
          {suggestionToast}
        </div>
      )}

      {/* AI Smart Content Suggestions Modal Drawer */}
      {showSuggestionsPanel && (
        <div className="ats-modal-overlay" style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(15, 23, 42, 0.65)',
          backdropFilter: 'blur(6px)',
          zIndex: 9999,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '20px'
        }}>
          <div style={{
            background: '#ffffff',
            borderRadius: '16px',
            maxWidth: '650px',
            width: '100%',
            maxHeight: '90vh',
            overflowY: 'auto',
            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)',
            border: '1px solid #e2e8f0'
          }}>
            {/* Header */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '18px 24px',
              borderBottom: '1px solid #e2e8f0',
              background: 'linear-gradient(135deg, #fff7ed 0%, #ffffff 100%)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ background: '#ff6b00', color: '#fff', padding: '8px', borderRadius: '10px', display: 'flex' }}>
                  <Sparkles size={20} />
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.15rem', color: '#0f172a', fontWeight: '700' }}>
                    💡 AI Smart Resume Suggestions
                  </h3>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: '#64748b' }}>
                    1-Click add high-impact skills, certifications, and bullet points tailored for your resume
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowSuggestionsPanel(false)}
                style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#64748b', padding: '4px' }}
              >
                <X size={20} />
              </button>
            </div>

            <div style={{ padding: '24px' }}>
              {/* Category 1: High-Impact Technical Skills */}
              <div style={{ marginBottom: '24px' }}>
                <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: '#0f172a', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Wand2 size={16} className="orange-text" />
                  Recommended Trending Skills
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {[
                    'TypeScript', 'Docker', 'AWS Cloud', 'REST API Architecture', 
                    'GraphQL', 'CI/CD Pipelines', 'Tailwind CSS', 'Redux Toolkit',
                    'Microservices', 'Jest & Unit Testing', 'PostgreSQL', 'System Design'
                  ].map((skill, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleAddSuggestedSkill(skill)}
                      style={{
                        background: '#fff7ed',
                        border: '1px solid #ffedd5',
                        color: '#c2410c',
                        padding: '6px 12px',
                        borderRadius: '20px',
                        fontSize: '0.82rem',
                        fontWeight: '600',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        transition: 'all 0.15s ease'
                      }}
                    >
                      <Plus size={14} /> {skill}
                    </button>
                  ))}
                </div>
              </div>

              {/* Category 2: Industry Certifications */}
              <div style={{ marginBottom: '24px' }}>
                <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: '#0f172a', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Award size={16} className="orange-text" />
                  Top Industry Certifications
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {[
                    { title: 'AWS Certified Solutions Architect', issuer: 'Amazon Web Services', date: '2024' },
                    { title: 'Meta Certified Professional Frontend Developer', issuer: 'Meta / Coursera', date: '2023' },
                    { title: 'Certified Kubernetes Administrator (CKA)', issuer: 'CNCF', date: '2024' }
                  ].map((cert, idx) => (
                    <div key={idx} style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      background: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      padding: '10px 14px',
                      borderRadius: '8px'
                    }}>
                      <div>
                        <div style={{ fontWeight: '600', fontSize: '0.88rem', color: '#1e293b' }}>{cert.title}</div>
                        <div style={{ fontSize: '0.78rem', color: '#64748b' }}>{cert.issuer} • {cert.date}</div>
                      </div>
                      <button
                        onClick={() => handleAddSuggestedCert(cert.title, cert.issuer, cert.date)}
                        style={{
                          background: '#ff6b00',
                          color: '#fff',
                          border: 'none',
                          padding: '6px 12px',
                          borderRadius: '6px',
                          fontSize: '0.78rem',
                          fontWeight: '600',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px'
                        }}
                      >
                        <Plus size={14} /> Add
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Category 3: Key Power Achievements */}
              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: '#0f172a', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Target size={16} className="orange-text" />
                  High-Impact Resume Accomplishments
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {[
                    'Improved application load speed by 42% through code splitting & asset optimization.',
                    'Engineered scalable microservices handling over 500,000 daily API requests with 99.9% uptime.',
                    'Led cross-functional team of 6 engineers to deliver flagship web product 2 weeks ahead of schedule.'
                  ].map((achievement, idx) => (
                    <div key={idx} style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '12px',
                      background: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      padding: '12px',
                      borderRadius: '8px'
                    }}>
                      <p style={{ margin: 0, flex: 1, fontSize: '0.83rem', color: '#334155', lineHeight: '1.4' }}>
                        "{achievement}"
                      </p>
                      <button
                        onClick={() => handleAddSuggestedAchievement(achievement)}
                        style={{
                          background: '#ff6b00',
                          color: '#fff',
                          border: 'none',
                          padding: '6px 12px',
                          borderRadius: '6px',
                          fontSize: '0.78rem',
                          fontWeight: '600',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                          whiteSpace: 'nowrap'
                        }}
                      >
                        <Plus size={14} /> Add
                      </button>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            <div style={{
              padding: '14px 24px',
              borderTop: '1px solid #e2e8f0',
              background: '#f8fafc',
              display: 'flex',
              justifyContent: 'flex-end'
            }}>
              <button
                onClick={() => setShowSuggestionsPanel(false)}
                style={{
                  background: '#0f172a',
                  color: '#ffffff',
                  border: 'none',
                  padding: '8px 18px',
                  borderRadius: '8px',
                  fontSize: '0.85rem',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Done / Close Panel
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

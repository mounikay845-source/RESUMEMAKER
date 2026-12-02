import React from 'react';
import AIDeveloperPython from './AIDeveloperPython';
import ATSProfessional from './ATSProfessional';
import ModernDeveloper from './ModernDeveloper';
import Minimal from './Minimal';
import Student from './Student';
import ProfessionalClassic from './ProfessionalClassic';
import ExecutiveLeadership from './ExecutiveLeadership';
import CreativePortfolio from './CreativePortfolio';
import TechMinimalist from './TechMinimalist';
import CompactSinglePage from './CompactSinglePage';
import ElegantSerif from './ElegantSerif';
import BlueHeadingSplit from './BlueHeadingSplit';
import ChevronSlateBanner from './ChevronSlateBanner';
import CleanCenteredMinimal from './CleanCenteredMinimal';
import ModernTwoColumnSans from './ModernTwoColumnSans';
import LaTeXAcademicSerif from './LaTeXAcademicSerif';
import DarkHeaderDotSidebar from './DarkHeaderDotSidebar';
import PurpleAcademicSidebar from './PurpleAcademicSidebar';
import EmojiHeaderMinimal from './EmojiHeaderMinimal';
import CyanBlueResearcher from './CyanBlueResearcher';
import NITTableAcademic from './NITTableAcademic';
import IITDhanbadTech from './IITDhanbadTech';
import BlueHeaderMinimalist from './BlueHeaderMinimalist';
import NavySidebarMinimal from './NavySidebarMinimal';
import SoftBlueAcademicPhoto from './SoftBlueAcademicPhoto';
import VibrantBlueInfographic from './VibrantBlueInfographic';
import GeneralistTechPills from './GeneralistTechPills';
import ModernBlueFirstLetter from './ModernBlueFirstLetter';
import SerifTwoColIconHobbies from './SerifTwoColIconHobbies';

export const templatesRegistry = [
  {
    id: 'redoyanul-ai-dev',
    name: 'Redoyanul AI & Python Engineer',
    description: 'Inspired by redoyanulhaque.me — Dark tech header, AI & Deep Learning stack, project performance cards, and cyber aesthetics.',
    component: AIDeveloperPython,
    badge: 'AI & Python (Redoyanul Haque Style)',
    category: 'creative'
  },
  {
    id: 'generalist-tech-pills',
    name: 'Generalist Tech Pills',
    description: 'Stacked large name header, circular sky-blue section icons, 2-column layout, and rounded technology pill tags.',
    component: GeneralistTechPills,
    badge: 'Tech & Engineering',
    category: 'functional'
  },
  {
    id: 'modern-blue-firstletter',
    name: 'Modern Blue First-Letter',
    description: 'Light/bold dual-tone header, blue first-letter section titles with horizontal dividers, and right-aligned blue dates.',
    component: ModernBlueFirstLetter,
    badge: 'Clean & Corporate',
    category: 'combination'
  },
  {
    id: 'serif-twocol-icon-hobbies',
    name: 'Serif Two-Col Icon Hobbies',
    description: 'Classic serif 2-column layout with photo box, underlined section titles, and custom icon cards for Hobbies & Interests.',
    component: SerifTwoColIconHobbies,
    badge: 'Classic & Creative',
    category: 'creative'
  },
  {
    id: 'iit-dhanbad-tech',
    name: 'IIT Dhanbad Technical',
    description: 'LaTeX-inspired academic CV with institution emblem, admission number, and structured technical project sections.',
    component: IITDhanbadTech,
    badge: 'IIT & Campus',
    category: 'academic'
  },
  {
    id: 'blue-header-minimalist',
    name: 'Blue Header Minimalist',
    description: 'Vibrant blue name header with clean single-column hierarchy, dash bullet skills, and work history.',
    component: BlueHeaderMinimalist,
    badge: 'Clean Corporate',
    category: 'chronological'
  },
  {
    id: 'navy-sidebar-minimal',
    name: 'Navy Sidebar Minimal',
    description: 'Dark navy blue sidebar with contact icons and white main content column with underline section titles.',
    component: NavySidebarMinimal,
    badge: 'Modern Two-Tone',
    category: 'combination'
  },
  {
    id: 'soft-blue-academic-photo',
    name: 'Soft Blue Academic Photo',
    description: 'Double-border photo header, soft blue accent blocks, italic quote banner, and timeline layout.',
    component: SoftBlueAcademicPhoto,
    badge: 'Classic Engineering',
    category: 'chronological'
  },
  {
    id: 'vibrant-blue-infographic',
    name: 'Vibrant Blue Infographic',
    description: 'Vibrant blue theme with round profile avatar, a day of my life donut chart, and accomplishment badges.',
    component: VibrantBlueInfographic,
    badge: 'Infographic & Research',
    category: 'creative'
  },
  {
    id: 'dark-header-dot-sidebar',
    name: 'Dark Header Dot Sidebar',
    description: 'Charcoal top banner with grey sidebar, red skill rating dots, icon contact list, and rounded tag badges.',
    component: DarkHeaderDotSidebar,
    badge: 'Infographic & Tech',
    category: 'creative'
  },
  {
    id: 'purple-academic-sidebar',
    name: 'Purple Academic Sidebar',
    description: 'Vibrant purple & indigo theme with quote box, accomplishment icons, dotted dividers, and pill outline badges.',
    component: PurpleAcademicSidebar,
    badge: 'Education & Leadership',
    category: 'academic'
  },
  {
    id: 'emoji-header-minimal',
    name: 'Emoji Header Minimal',
    description: 'Clean classic resume with colorful emoji contact icons, hand emoji skill levels, and underlined section titles.',
    component: EmojiHeaderMinimal,
    badge: 'Student & Tech',
    category: 'functional'
  },
  {
    id: 'cyan-blue-researcher',
    name: 'Cyan Blue Researcher',
    description: 'Dark blue & cyan headings, detailed research/publication lists, and clear academic project hierarchy.',
    component: CyanBlueResearcher,
    badge: 'Robotics & AI',
    category: 'academic'
  },
  {
    id: 'nit-table-academic',
    name: 'NIT Table Academic',
    description: 'LaTeX-inspired academic CV with institution header, boxed education table grid, and detailed course lists.',
    component: NITTableAcademic,
    badge: 'Engineering & Campus',
    category: 'academic'
  },
  {
    id: 'blue-heading-split',
    name: 'Blue Heading Split',
    description: 'Two-column layout with vibrant blue uppercase headings, links, and structured skills column.',
    component: BlueHeadingSplit,
    badge: 'Academic & Tech',
    category: 'creative'
  },
  {
    id: 'chevron-slate-banner',
    name: 'Chevron Slate Banner',
    description: 'Dark slate executive header and section banners with chevron bullets and avatar support.',
    component: ChevronSlateBanner,
    badge: 'Executive & Corporate',
    category: 'combination'
  },
  {
    id: 'clean-centered-minimal',
    name: 'Clean Centered Minimal',
    description: 'Clean academic layout with centered name, thin horizontal hairline dividers, and top link headers.',
    component: CleanCenteredMinimal,
    badge: 'Academic & Research',
    category: 'chronological'
  },
  {
    id: 'modern-two-column-sans',
    name: 'Modern Two-Column Sans',
    description: 'Modern developer layout with light/bold typography, cyan contact highlights, and grey sidebar titles.',
    component: ModernTwoColumnSans,
    badge: 'Modern Tech & Design',
    category: 'combination'
  },
  {
    id: 'latex-academic-serif',
    name: 'LaTeX Academic Serif',
    description: 'Classic Computer Modern serif layout with icon contact row and full underline section titles.',
    component: LaTeXAcademicSerif,
    badge: 'Classic & Research',
    category: 'academic'
  },
  {
    id: 'ats-professional',
    name: 'ATS Professional',
    description: 'Clean, one-column, ATS-friendly layout optimized for applicant tracking systems.',
    component: ATSProfessional,
    badge: 'Popular for Tech',
    category: 'chronological'
  },
  {
    id: 'modern-developer',
    name: 'Modern Developer',
    description: 'Modern design tailored for software engineers and full-stack developers.',
    component: ModernDeveloper,
    badge: 'Developer Choice',
    category: 'combination'
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Simple, clean, and elegant one-page resume layout with strong whitespace.',
    component: Minimal,
    badge: 'Clean & Simple',
    category: 'chronological'
  },
  {
    id: 'student',
    name: 'Student',
    description: 'Designed for college students and freshers, highlighting education and projects.',
    component: Student,
    badge: 'Fresher Friendly',
    category: 'functional'
  },
  {
    id: 'professional-classic',
    name: 'Professional Classic',
    description: 'Traditional corporate appearance with strong section hierarchy and serif headings.',
    component: ProfessionalClassic,
    badge: 'Executive & Corporate',
    category: 'chronological'
  },
  {
    id: 'executive-leadership',
    name: 'Executive Leadership',
    description: 'High-impact dark executive header tailored for senior leaders and managers.',
    component: ExecutiveLeadership,
    badge: 'Senior & Managerial',
    category: 'combination'
  },
  {
    id: 'creative-portfolio',
    name: 'Creative Portfolio',
    description: 'Two-column sidebar accent design for designers, creatives, and visual artists.',
    component: CreativePortfolio,
    badge: 'Design & Creative',
    category: 'creative'
  },
  {
    id: 'tech-minimalist',
    name: 'Tech Minimalist',
    description: 'Code-styled typography and clean layout built for software developers.',
    component: TechMinimalist,
    badge: 'Minimal Code Style',
    category: 'functional'
  },
  {
    id: 'compact-single-page',
    name: 'Compact Single Page',
    description: 'Dense grid arrangement designed to fit comprehensive content onto one page.',
    component: CompactSinglePage,
    badge: 'Dense One-Pager',
    category: 'functional'
  },
  {
    id: 'elegant-serif',
    name: 'Elegant Serif',
    description: 'Refined serif typography with traditional double rule borders and timeless style.',
    component: ElegantSerif,
    badge: 'Classic Serif',
    category: 'chronological'
  }
];

class TemplateErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Template render error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      const fallbackProps = this.props.templateProps || {};
      return <ATSProfessional {...fallbackProps} />;
    }
    return this.props.children;
  }
}

function TemplateSwitch({ templateId = 'iit-dhanbad-tech', data = {}, activeSection = '', onSelectSection, isThumbnail = false }) {
  const safeData = data || {};
  switch (templateId) {
    case 'generalist-tech-pills':
      return <GeneralistTechPills data={safeData} activeSection={activeSection} onSelectSection={onSelectSection} isThumbnail={isThumbnail} />;
    case 'modern-blue-firstletter':
      return <ModernBlueFirstLetter data={safeData} activeSection={activeSection} onSelectSection={onSelectSection} isThumbnail={isThumbnail} />;
    case 'serif-twocol-icon-hobbies':
      return <SerifTwoColIconHobbies data={safeData} activeSection={activeSection} onSelectSection={onSelectSection} isThumbnail={isThumbnail} />;
    case 'iit-dhanbad-tech':
      return <IITDhanbadTech data={safeData} activeSection={activeSection} onSelectSection={onSelectSection} isThumbnail={isThumbnail} />;
    case 'blue-header-minimalist':
      return <BlueHeaderMinimalist data={safeData} activeSection={activeSection} onSelectSection={onSelectSection} isThumbnail={isThumbnail} />;
    case 'navy-sidebar-minimal':
      return <NavySidebarMinimal data={safeData} activeSection={activeSection} onSelectSection={onSelectSection} isThumbnail={isThumbnail} />;
    case 'soft-blue-academic-photo':
      return <SoftBlueAcademicPhoto data={safeData} activeSection={activeSection} onSelectSection={onSelectSection} isThumbnail={isThumbnail} />;
    case 'vibrant-blue-infographic':
      return <VibrantBlueInfographic data={safeData} activeSection={activeSection} onSelectSection={onSelectSection} isThumbnail={isThumbnail} />;
    case 'redoyanul-ai-dev':
      return <AIDeveloperPython data={safeData} activeSection={activeSection} onSelectSection={onSelectSection} isThumbnail={isThumbnail} />;
    case 'dark-header-dot-sidebar':
      return <DarkHeaderDotSidebar data={safeData} activeSection={activeSection} onSelectSection={onSelectSection} isThumbnail={isThumbnail} />;
    case 'purple-academic-sidebar':
      return <PurpleAcademicSidebar data={safeData} activeSection={activeSection} onSelectSection={onSelectSection} isThumbnail={isThumbnail} />;
    case 'emoji-header-minimal':
      return <EmojiHeaderMinimal data={safeData} activeSection={activeSection} onSelectSection={onSelectSection} isThumbnail={isThumbnail} />;
    case 'cyan-blue-researcher':
      return <CyanBlueResearcher data={safeData} activeSection={activeSection} onSelectSection={onSelectSection} isThumbnail={isThumbnail} />;
    case 'nit-table-academic':
      return <NITTableAcademic data={safeData} activeSection={activeSection} onSelectSection={onSelectSection} isThumbnail={isThumbnail} />;
    case 'blue-heading-split':
      return <BlueHeadingSplit data={safeData} activeSection={activeSection} onSelectSection={onSelectSection} isThumbnail={isThumbnail} />;
    case 'chevron-slate-banner':
      return <ChevronSlateBanner data={safeData} activeSection={activeSection} onSelectSection={onSelectSection} isThumbnail={isThumbnail} />;
    case 'clean-centered-minimal':
      return <CleanCenteredMinimal data={safeData} activeSection={activeSection} onSelectSection={onSelectSection} isThumbnail={isThumbnail} />;
    case 'modern-two-column-sans':
      return <ModernTwoColumnSans data={safeData} activeSection={activeSection} onSelectSection={onSelectSection} isThumbnail={isThumbnail} />;
    case 'latex-academic-serif':
      return <LaTeXAcademicSerif data={safeData} activeSection={activeSection} onSelectSection={onSelectSection} isThumbnail={isThumbnail} />;
    case 'ats-professional':
      return <ATSProfessional data={safeData} activeSection={activeSection} onSelectSection={onSelectSection} isThumbnail={isThumbnail} />;
    case 'modern-developer':
      return <ModernDeveloper data={safeData} activeSection={activeSection} onSelectSection={onSelectSection} isThumbnail={isThumbnail} />;
    case 'minimal':
      return <Minimal data={safeData} activeSection={activeSection} onSelectSection={onSelectSection} isThumbnail={isThumbnail} />;
    case 'student':
      return <Student data={safeData} activeSection={activeSection} onSelectSection={onSelectSection} isThumbnail={isThumbnail} />;
    case 'professional-classic':
      return <ProfessionalClassic data={safeData} activeSection={activeSection} onSelectSection={onSelectSection} isThumbnail={isThumbnail} />;
    case 'executive-leadership':
      return <ExecutiveLeadership data={safeData} activeSection={activeSection} onSelectSection={onSelectSection} isThumbnail={isThumbnail} />;
    case 'creative-portfolio':
      return <CreativePortfolio data={safeData} activeSection={activeSection} onSelectSection={onSelectSection} isThumbnail={isThumbnail} />;
    case 'tech-minimalist':
      return <TechMinimalist data={safeData} activeSection={activeSection} onSelectSection={onSelectSection} isThumbnail={isThumbnail} />;
    case 'compact-single-page':
      return <CompactSinglePage data={safeData} activeSection={activeSection} onSelectSection={onSelectSection} isThumbnail={isThumbnail} />;
    case 'elegant-serif':
      return <ElegantSerif data={safeData} activeSection={activeSection} onSelectSection={onSelectSection} isThumbnail={isThumbnail} />;
    default:
      return <IITDhanbadTech data={safeData} activeSection={activeSection} onSelectSection={onSelectSection} isThumbnail={isThumbnail} />;
  }
}

export default function ResumeTemplateRenderer(props) {
  return (
    <TemplateErrorBoundary templateProps={props}>
      <TemplateSwitch {...props} />
    </TemplateErrorBoundary>
  );
}



export type ProjectLinkKind = "playstore" | "appstore" | "web";

export interface LinkItem {
  label: string;
  value: string;
  href: string;
  kind?: ProjectLinkKind;
}

export interface LabelValueItem {
  label: string;
  value: string;
}

export interface Profile {
  name: string;
  title: string;
  location: string;
  availability: string;
  greeting: string;
  summary: string;
  links: LinkItem[];
  skillGroups: SkillGroup[];
}

export interface SectionContent {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  guide?: string;
  bio?: string[];
  chips?: string[];
  themes?: Array<{
    title: string;
    items: string[];
  }>;
}

export interface SiteSections {
  about: SectionContent;
  experience: SectionContent;
  projects: SectionContent;
  skills: SectionContent;
  contact: SectionContent;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  companyNote?: string;
  location: string;
  period: string;
  stack: string[];
  achievements: string[];
}

export interface ProjectStat {
  label: string;
  value: string;
}

export interface ProjectDetailSection {
  title: string;
  content: string[];
}

export interface ProjectGalleryItem {
  title: string;
  alt: string;
  src: string;
}

export interface PlanningShowcaseItem {
  id: string;
  projectName: string;
  title: string;
  description: string;
  imageSrc: string;
}

export interface Project {
  id: string;
  name: string;
  category: string;
  period: string;
  galleryEyebrow?: string;
  tagline: string;
  role: string;
  collaboration: string;
  status: string;
  summary: string;
  highlights: string[];
  outcomes: string[];
  stats: ProjectStat[];
  detailSections: ProjectDetailSection[];
  technology: string[];
  links: LinkItem[];
  images?: ProjectGalleryItem[];
  gallery?: ProjectGalleryItem[];
  architectureGallery?: ProjectGalleryItem[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Education {
  degree: string;
  institution: string;
}

export interface HeroUiContent {
  primaryCta: string;
  secondaryCta: string;
  panelLead: string;
  panelCards: LabelValueItem[];
  portraitAlt: string;
}

export interface PageHeroUiContent {
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  badge?: string;
  asideText?: string;
  notes?: LabelValueItem[];
  metrics?: LabelValueItem[];
}

export interface FooterUiContent {
  heading: string;
  pagesLabel: string;
  connectLabel: string;
  formTitle: string;
  formDescription: string;
  nameLabel: string;
  emailLabel: string;
  queryLabel: string;
  namePlaceholder: string;
  emailPlaceholder: string;
  queryPlaceholder: string;
  submitLabel: string;
  submittingLabel: string;
  bottomNote: string;
}

export interface ProjectDetailUiContent {
  primaryCta: string;
  secondaryCta: string;
  snapshotBadge: string;
  roleLabel: string;
  collaborationLabel: string;
  highlightsTitle: string;
  outcomeTitle: string;
  technologyTitle: string;
  relatedIndex: string;
  relatedEyebrow: string;
  relatedTitle: string;
}

export interface SiteUiContent {
  headerHomeLabel: string;
  headerBrandCaption: string;
  headerCta: string;
  homeHero: HeroUiContent;
  projectsPage: PageHeroUiContent;
  experiencePage: PageHeroUiContent;
  contactPage: PageHeroUiContent;
  projectsSection: {
    galleryEyebrow: string;
    caseStudyCta: string;
    browseAllCta: string;
  };
  planningSection: {
    quote: string;
    eyebrow: string;
    title: string;
    description: string;
  };
  contactSection: {
    detailsTitle: string;
    educationTitle: string;
  };
  footer: FooterUiContent;
  projectDetail: ProjectDetailUiContent;
}

export interface SiteContent {
  profile: Profile;
  sections: SiteSections;
  experiences: Experience[];
  projects: Project[];
  planningShowcase: PlanningShowcaseItem[];
  education: Education[];
  ui: SiteUiContent;
}

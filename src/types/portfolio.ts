export type Locale = 'en' | 'fr';
export type LocalizedText = Record<Locale, string>;
export type ProjectCategory = 'professional' | 'academic' | 'freelance' | 'personal';
export type CaseStudyOutcome =
  | { kind: 'result'; text: LocalizedText }
  | { kind: 'scope'; text: LocalizedText };

export interface LinkSource {
  label: LocalizedText;
  url: string;
}

export interface LocalizedLink {
  label: string;
  url: string;
}

/** One résumé per language; the site offers both and highlights the one matching the UI language. */
export interface Resumes {
  current: string;
  en: string;
  fr: string;
}

export interface TechnologyDomainSource {
  id: string;
  label: LocalizedText;
  description: LocalizedText;
  technologies: string[];
}

export interface TechnologyDomain {
  id: string;
  label: string;
  description: string;
  technologies: string[];
}

export interface ExperienceSource {
  id: string;
  company: string;
  role: LocalizedText;
  period: LocalizedText;
  mission: LocalizedText;
  environment: string[];
  contributions: LocalizedText[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  mission: string;
  environment: string[];
  contributions: string[];
}

export interface ProjectSource {
  id: string;
  category: ProjectCategory;
  status: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  problem: LocalizedText;
  architecture: LocalizedText;
  role: LocalizedText;
  outcome: CaseStudyOutcome;
  technologies: string[];
  details?: LocalizedText[];
  links: LinkSource[];
}

export interface Project {
  id: string;
  category: ProjectCategory;
  status: string;
  title: string;
  subtitle: string;
  problem: string;
  architecture: string;
  role: string;
  outcome: { kind: CaseStudyOutcome['kind']; text: string };
  technologies: string[];
  details: string[];
  links: LocalizedLink[];
}

export interface CertificationSource {
  id: string;
  title: string;
  provider: string;
  /** Official badge image served from /public/badges. */
  badge: string;
  exam?: string;
  /** Only set when the issue date is confirmed. */
  issued?: LocalizedText;
  expires: LocalizedText;
  url: string;
  skills: string[];
}

export interface Certification {
  id: string;
  title: string;
  provider: string;
  badge: string;
  exam?: string;
  issued?: string;
  expires: string;
  url: string;
  skills: string[];
}

export interface EducationSource {
  id: string;
  degree: LocalizedText;
  school: LocalizedText;
  period: LocalizedText;
  location: LocalizedText;
}

export interface Education {
  id: string;
  degree: string;
  school: string;
  period: string;
  location: string;
}

export interface PortfolioSource {
  identity: {
    name: string;
    title: LocalizedText;
    shortTitle: LocalizedText;
    headline: LocalizedText;
    description: LocalizedText;
    availability: LocalizedText;
    location: LocalizedText;
    languages: LocalizedText;
    email: string;
    phoneDisplay: string;
    phoneHref: string;
    portrait: string;
    github: string;
    linkedin: string;
  };
  navigation: Array<{ id: string; label: LocalizedText }>;
  hero: {
    disciplines: LocalizedText[];
    /** Certification badges must match `certifications`; skill badges never imply a credential. */
    certificationBadges: string[];
    skillBadges: LocalizedText[];
    actions: {
      projects: LocalizedText;
      contact: LocalizedText;
      lab: LocalizedText;
    };
  };
  about: {
    heading: LocalizedText;
    profileLabel: LocalizedText;
    paragraphs: LocalizedText[];
    interests: LocalizedText[];
  };
  technologyDomains: TechnologyDomainSource[];
  experiences: ExperienceSource[];
  projects: ProjectSource[];
  certifications: CertificationSource[];
  education: EducationSource[];
  resumes: Record<Locale, string>;
  labels: Record<string, LocalizedText>;
  contact: {
    heading: LocalizedText;
    subheading: LocalizedText;
    terminalCommand: string;
    terminalStatus: LocalizedText;
  };
};

export interface LocalizedPortfolio {
  identity: {
    name: string;
    title: string;
    shortTitle: string;
    headline: string;
    description: string;
    availability: string;
    location: string;
    languages: string;
    email: string;
    phoneDisplay: string;
    phoneHref: string;
    portrait: string;
    github: string;
    linkedin: string;
  };
  navigation: Array<{ id: string; label: string }>;
  hero: {
    disciplines: string[];
    certificationBadges: string[];
    skillBadges: string[];
    actions: { projects: string; contact: string; lab: string };
  };
  about: { heading: string; profileLabel: string; paragraphs: string[]; interests: string[] };
  technologyDomains: TechnologyDomain[];
  experiences: Experience[];
  projects: Project[];
  certifications: Certification[];
  education: Education[];
  resumes: Resumes;
  labels: Record<string, string>;
  contact: {
    heading: string;
    subheading: string;
    terminalCommand: string;
    terminalStatus: string;
  };
}

export type NavItem = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
  handle: string;
};

export type SiteConfig = {
  name: string;
  shortName: string;
  role: string;
  tagline: string;
  description: string;
  keywords: string[];
  location: string;
  email: string;
  availability: string;
  url: string;
  github: string;
  linkedin: string;
  cvPath: string;
  nav: NavItem[];
  socials: SocialLink[];
};

export type TimelineEntry = {
  period: string;
  title: string;
  description: string;
};

export type AboutInfo = {
  lead: string;
  bio: string[];
  timeline: TimelineEntry[];
};

export type StackCategory = {
  id: string;
  title: string;
  description: string;
  items: string[];
};

export type ProjectStatus = "en-produccion" | "en-desarrollo" | "prototipo";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  year: number;
  role: string;
  stack: string[];
  status: ProjectStatus;
  featured: boolean;
  repositoryUrl?: string;
  demoUrl?: string;
  image: string;
};

export type TeachingSubject = {
  id: string;
  name: string;
  level: string;
  description: string;
  topics: string[];
};

export type TeachingInfo = {
  institution: string;
  role: string;
  since: string;
  approach: string;
  subjects: TeachingSubject[];
};

export type SecurityArea = {
  id: string;
  title: string;
  description: string;
  tools: string[];
};

export type SecurityInfo = {
  credential: string;
  institution: string;
  year: string;
  summary: string;
  areas: SecurityArea[];
  ethics: string;
};

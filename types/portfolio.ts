export type ProjectCategory = "Fashion Design" | "Surface & Textile" | "Styling" | "Business";

export interface ProjectPdf {
  /** Lightweight, per-project PDF sliced from the master portfolio deck. */
  file: string;
  /** Number of pages inside the sliced PDF. */
  pages: number;
  /** Preview image rendered from the project's lead page. */
  cover: string;
  /** Page numbers in the original 32-page master deck. */
  sourcePages: number[];
}

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  year: string;
  category: ProjectCategory;
  tag: string;
  role: string;
  description: string;
  materials: string;
  highlights: string[];
  tools: string[];
  pdf: ProjectPdf;
  coverAlt: string;
  featured?: boolean;
}

export interface EducationEntry {
  id: string;
  period: string;
  title: string;
  place: string;
  detail: string;
  meta?: string;
}

export interface ExperienceEntry {
  id: string;
  period: string;
  role: string;
  place: string;
  detail: string;
  type: string;
}

export interface OrganizationEntry {
  id: string;
  period: string;
  role: string;
  place: string;
  detail: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  period: string;
}

export interface Achievement {
  id: string;
  year: string;
  title: string;
  detail: string;
  venue: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export interface Stat {
  value: string;
  label: string;
}

export interface SocialLink {
  Icon: string;
  url: string;
  name: string;
}

export interface Profile {
  name: string;
  firstName: string;
  lastName: string;
  title: string;
  tagline: string;
  bio: string;
  longBio: string;
  portrait: { src: string; alt: string };
  cvHref: string;
  portfolioHref: string;
  location: string;
  email: string;
  phone: string;
  instagram: string;
  availability: string;
  stats: Stat[];
  tag_box: SocialLink[];
}


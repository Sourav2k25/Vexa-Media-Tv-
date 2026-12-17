export type ProjectCategory = 
  | 'All'
  | 'Talking Head'
  | 'Short Form'
  | 'Real Estate reels'
  | 'Documentary'
  | 'Podcast';

export interface Project {
  id: string | number;
  title: string;
  category: ProjectCategory;
  youtubeUrl: string;
  description: string;
  client: string;
  year: string;
  featured?: boolean;
  duration?: string;
  highlightMetric?: string;
  tags?: string[];
  thumbnailOverride?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
  iconName: string;
  tag: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  specialty?: string;
  department?: 'Leadership' | 'Operations' | 'Creative' | 'Editorial';
  linkedin?: string;
  instagram?: string;
  twitter?: string;
}

export interface StatItem {
  id: string;
  value: string;
  numericValue: number;
  suffix: string;
  label: string;
  description?: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar?: string;
  quote: string;
  projectType: string;
  rating: number;
  date?: string;
  verified?: boolean;
  highlightMetric?: string;
}

export interface ProcessStep {
  step: string;
  number: string;
  title: string;
  description: string;
  details: string[];
}

export interface PillarItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  icon: string;
  statBadge?: string;
}

export interface IndustryItem {
  id: string;
  name: string;
  focus: string;
  icon: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  positioning: string;
  heroHeadline: string;
  heroSubheadline: string;
  showreelTitle: string;
  showreelYoutubeUrl: string;
  email: string;
  phone?: string;
  location: string;
  availability: string;
  calendlyUrl?: string;
}

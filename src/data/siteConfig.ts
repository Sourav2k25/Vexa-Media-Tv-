import { SiteConfig, StatItem } from '../types';

export const siteConfig: SiteConfig = {
  name: 'VEXA Media',
  tagline: 'Video Editing & Creative Post-Production Agency',
  positioning: 'Video Editing & Creative Post-Production Agency',
  heroHeadline: 'We Turn Raw Footage Into Content That Performs.',
  heroSubheadline: 'VEXA Media is a video editing agency helping creators, brands, and businesses transform raw footage into polished, engaging, high-retention content.',
  showreelTitle: 'VEXA Media Showreel 2026',
  // High quality creative video showreel
  showreelYoutubeUrl: 'https://youtu.be/olYhNAQkzuA', 
  email: 'vexamediatv@gmail.com',
  location: 'Global Creative Studio',
  availability: 'Accepting select Q2/Q3 2026 client partners',
  calendlyUrl: 'https://calendly.com/souravbarua374/book-your-slot'
};

export const agencyStats: StatItem[] = [
  {
    id: 'exp',
    value: '5+',
    numericValue: 5,
    suffix: '+',
    label: 'Years Experience',
    description: 'Post-production excellence across modern video formats'
  },
  {
    id: 'projects',
    value: '1600+',
    numericValue: 1600,
    suffix: '+',
    label: 'Projects Completed',
    description: 'From viral shorts to long-form cinematic documentaries'
  },
  {
    id: 'clients',
    value: '50+',
    numericValue: 50,
    suffix: '+',
    label: 'Clients Served',
    description: 'Creators, top tier founders, and global venture brands'
  },
  {
    id: 'formats',
    value: 'Multiple',
    numericValue: 10,
    suffix: '+',
    label: 'Content Formats',
    description: 'YouTube, Podcasts, Shorts, Commercials & Case Studies'
  }
];

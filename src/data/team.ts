import { TeamMember } from '../types';
import souravPortrait from '../assets/images/sourav_official_photo_1787380165869.jpg';
import diponkarPortrait from '../assets/images/regenerated_image_1787381721121.jpg';
import hridoyPortrait from '../assets/images/regenerated_image_1787381726557.png';
import nodiPortrait from '../assets/images/regenerated_image_1787381717765.png';
import sazzadPortrait from '../assets/images/regenerated_image_1787381722612.png';
import durjoyPortrait from '../assets/images/regenerated_image_1787566793492.png';
import ahsanSadikPortrait from '../assets/images/regenerated_image_1790796858990.png';
import tansenPortrait from '../assets/images/regenerated_image_1787566790305.png';

export const teamMembers: TeamMember[] = [
  {
    id: 'sourav-b',
    name: 'Sourav B.',
    role: 'Founder & CEO',
    department: 'Leadership',
    image: souravPortrait,
    bio: 'Leading VEXA Media with a focus on creative direction, video editing, client relationships, and building high-quality content systems.',
    specialty: 'Executive Direction & Narrative Pacing',
    linkedin: 'https://www.linkedin.com/in/sourav-barua-editor',
    instagram: 'https://www.instagram.com/sourav_sreyaash?utm_source=ig_web_button_share_sheet&igsi=ZDNlZDc0MzIxNw=='
  },
  {
    id: 'diponkar-b',
    name: 'Diponkar B.',
    role: 'Co-Founder & Manager',
    department: 'Leadership',
    image: diponkarPortrait,
    bio: 'Driving studio growth, strategic client partnerships, workflow modernization, and high-standard creative execution across all productions.',
    specialty: 'Post-Production Strategy & Client Experience'
  },
  {
    id: 'hridoy',
    name: 'Hridoy',
    role: 'Finance Manager',
    department: 'Operations',
    image: hridoyPortrait,
    bio: 'Oversees studio financial planning, budgeting, invoicing workflows, and accounts management to ensure financial integrity and seamless production operations.',
    specialty: 'Finance Management'
  },
  {
    id: 'nodi-b',
    name: 'Nodi B.',
    role: 'Client Outreacher',
    department: 'Creative',
    image: nodiPortrait,
    bio: 'Leads creator outreach partnerships, client communication pipelines, relationship management, and onboarding workflows for studio accounts.',
    specialty: 'Client Management'
  },
  {
    id: 'sazzad',
    name: 'Sazzad',
    role: 'Senior Video Editor',
    department: 'Editorial',
    image: sazzadPortrait,
    bio: 'Master of rhythmic cutdowns, narrative hook engineering, and retention-maximizing visual dynamics for high-impact YouTube and documentary edits.',
    specialty: 'Long-Form YouTube & Rhythmic Editing'
  },
  {
    id: 'durjoy',
    name: 'Durjoy',
    role: 'Short reels Video Editor',
    department: 'Editorial',
    image: durjoyPortrait,
    bio: 'Specializes in high-velocity short-form pacing (Reels, TikToks, Shorts), 3D kinetic typography, and audio-reactive motion graphic design.',
    specialty: 'Short-Form Architecture & Motion Design'
  },
  {
    id: 'tansen',
    name: 'Tansen',
    role: 'Senior Motion Artist',
    department: 'Editorial',
    image: tansenPortrait,
    bio: 'Crafts bespoke 2D/3D motion assets, kinetic typography, visual effects, and dynamic graphical animations for creators and brands.',
    specialty: 'Expert Motion Designer'
  },
  {
    id: 'ahsan-sadik',
    name: 'Ahsan Sadik',
    role: 'Senior Motion Designer',
    department: 'Editorial',
    image: ahsanSadikPortrait,
    bio: 'Expert Visual Storyteller and 3D motion designer, Animated Text captions, VFX for flagship Productions.',
    specialty: 'Expert Visual Storyteller'
  }
];

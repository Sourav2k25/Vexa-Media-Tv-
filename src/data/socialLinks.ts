export interface SocialLink {
  platform: 'YouTube' | 'Instagram' | 'LinkedIn' | 'Facebook' | 'Twitter';
  url: string;
  label: string;
  handle: string;
}

export const socialLinks: SocialLink[] = [
  {
    platform: 'YouTube',
    url: 'https://www.youtube.com/@vexa_media_tv',
    label: 'YouTube',
    handle: '@vexa_media_tv'
  },
  {
    platform: 'Instagram',
    url: 'https://www.instagram.com/vexa_media_?igsi=MWJ6dDc0NGVkb2Nidw==',
    label: 'Instagram',
    handle: '@vexa_media_'
  },
  {
    platform: 'LinkedIn',
    url: 'https://www.linkedin.com/company/vexa-mediatv',
    label: 'LinkedIn',
    handle: 'vexa-mediatv'
  }
];


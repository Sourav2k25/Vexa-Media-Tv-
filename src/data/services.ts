import { ServiceItem } from '../types';

export const services: ServiceItem[] = [
  {
    id: 'long-form',
    title: 'Long-Form Video Editing',
    shortDesc: 'YouTube videos, documentaries, interviews, educational content, podcasts, and storytelling.',
    fullDesc: 'Transform hours of unscripted footage or multi-cam recordings into tightly structured, cinematic stories that keep viewers immersed from opening hook to outro.',
    deliverables: [
      'Narrative structuring & pacing optimization',
      'Multi-camera color matching & angle cuts',
      'Custom cinematic sound design & audio mastering',
      'Curated B-roll selection & visual enhancements'
    ],
    iconName: 'Film',
    tag: 'Flagship'
  },
  {
    id: 'short-form',
    title: 'Short-Form Content',
    shortDesc: 'Reels, Shorts, TikTok, social media content and retention-focused edits.',
    fullDesc: 'Vertical video engineered specifically for platform algorithms. High-velocity visual cuts, kinetic dynamic subtitles, and frame-by-frame engagement triggers.',
    deliverables: [
      '0-3 second hook optimization & retention loops',
      'Custom kinetic typography & caption animations',
      'Micro-sound effects, swooshes, and audio punches',
      'Optimized 9:16 aspect ratio framing & safe zones'
    ],
    iconName: 'Smartphone',
    tag: 'High Growth'
  },
  {
    id: 'youtube-editing',
    title: 'YouTube Editing',
    shortDesc: 'Pacing, storytelling, B-roll, motion graphics, captions and sound design.',
    fullDesc: 'Built around viewer retention curves and click-to-watch satisfaction. We eliminate dead air, craft pattern interrupts, and keep your audience glued.',
    deliverables: [
      'Retention curve pacing & pattern interrupts',
      'Custom title sequences & graphic overlays',
      'End screen cards & subscriber action animations',
      'Thumbnail-aligned intro storytelling hooks'
    ],
    iconName: 'Tv',
    tag: 'Core'
  },
  {
    id: 'podcast-editing',
    title: 'Podcast Editing',
    shortDesc: 'Multi-camera editing, audio cleanup, captions, B-roll and social clips.',
    fullDesc: 'End-to-end post-production for video podcasts. Crystal clear dialogue, active speaker tracking, and automated multi-clip social promotion packages.',
    deliverables: [
      'Multi-microphone audio de-noising & mastering',
      'Automated & manual speaker switching',
      'Branded background frames & animated lower-thirds',
      '3-5 viral short clips extracted per episode'
    ],
    iconName: 'Mic',
    tag: 'Turnkey'
  },
  {
    id: 'motion-graphics',
    title: 'Motion Graphics',
    shortDesc: 'Titles, lower thirds, transitions, animated graphics and visual storytelling.',
    fullDesc: 'Elevate your brand presence with custom motion design. From kinetic typography and UI mockups to animated statistics, charts, and brand idents.',
    deliverables: [
      'Bespoke animated lower thirds & title cards',
      'UI/UX software walkthrough mockups & callouts',
      'Data visualization, graphs & kinetic numbers',
      'Seamless brand asset integration'
    ],
    iconName: 'Layers',
    tag: 'Creative'
  },
  {
    id: 'content-repurposing',
    title: 'Content Repurposing',
    shortDesc: 'Turn one long-form video into multiple short-form pieces.',
    fullDesc: 'Maximize the ROI of every recording session. We take your keynotes, webinars, and long-form videos and distill them into an entire month of multi-platform content.',
    deliverables: [
      'Timestamp curation of highest-impact moments',
      'Multi-platform reformatting (9:16, 1:1, 4:5, 16:9)',
      'Platform-native formatting & engaging headlines',
      'Content calendar ready batch deliveries'
    ],
    iconName: 'RefreshCw',
    tag: 'High ROI'
  }
];

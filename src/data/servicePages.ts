export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServicePageData {
  slug: string;
  path: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  eyebrow: string;
  heroSummary: string;
  overviewParagraphs: string[];
  whoItIsFor: string[];
  benefits: {
    title: string;
    description: string;
  }[];
  deliverables: string[];
  workflowNote: string;
  portfolioProjectIds: string[];
  faqs: ServiceFaqItem[];
  relatedServiceSlugs: string[];
  relatedBlogSlugs: string[];
}

export const servicePages: ServicePageData[] = [
  {
    slug: 'youtube-video-editing',
    path: '/services/youtube-video-editing',
    seoTitle: 'YouTube Video Editing Services | Vexa Media',
    seoDescription:
      'Professional YouTube video editing services for creators and channels. Retention pacing, storytelling, B-roll, motion graphics, and sound design by Vexa Media.',
    h1: 'YouTube Video Editing Services Built for Audience Retention',
    eyebrow: 'YouTube Post-Production',
    heroSummary:
      'Vexa Media partners with YouTubers, educators, and creator-led brands across the USA, UK, Canada, Australia, and Europe to transform raw talking-head and documentary footage into high-retention YouTube episodes.',
    overviewParagraphs: [
      'Growing a YouTube channel requires more than trimming mistakes and adding background music. Viewer attention drops within seconds when the opening hook lacks visual momentum or when mid-video explanations drag without context. Our YouTube video editing service focuses on narrative clarity, rhythmic pacing, and strategic pattern interrupts designed around real watch-time behavior.',
      'From 10-minute educational breakdowns to 45-minute investigative video essays and multi-camera interviews, every cut is intentional. We align the first 30 seconds with your video title and thumbnail promise, remove dead air, layer relevant B-roll and animated visual explainers, and master vocal audio so viewers stay engaged through the final frame.'
    ],
    whoItIsFor: [
      'Solo YouTube creators scaling upload consistency from weekly to multi-weekly schedules',
      'Business founders, coaches, and SaaS educators building authority channels',
      'Documentary-style storytellers and commentary channels requiring archival research and motion graphics',
      'International creator teams needing dependable 48–72 hour post-production turnarounds'
    ],
    benefits: [
      {
        title: 'Stronger Opening Hooks',
        description:
          'We craft tight 15–30 second intros that confirm the viewer clicked the right video and establish immediate curiosity.'
      },
      {
        title: 'Retention-Driven Pacing',
        description:
          'Strategic B-roll, subtle camera punch-ins, and chapter transitions eliminate flat spots without overwhelming the story.'
      },
      {
        title: 'Custom Motion Graphics & Callouts',
        description:
          'On-brand lower thirds, animated charts, UI screen callouts, and kinetic text clarify complex points visually.'
      },
      {
        title: 'Broadcast-Clean Sound Design',
        description:
          'Dialogue EQ, de-reverb, noise removal, balanced music ducking, and subtle SFX elevate perceived production value.'
      }
    ],
    deliverables: [
      'Full narrative assembly cut with pacing and dead-air cleanup',
      'Custom opening hook edit aligned with thumbnail and title',
      'Curated B-roll, archival clips, and contextual visual overlays',
      'Motion graphics, animated chapter cards, and data callouts',
      'Studio vocal mastering, SFX accents, and licensed music bed',
      '4K H.264 / ProRes export plus end-screen timing and frame-accurate revisions'
    ],
    workflowNote:
      'Typical first-cut delivery is 48–72 hours after raw footage intake, with dedicated editor continuity so every episode matches your channel style.',
    portfolioProjectIds: ['proj-15', 'proj-16', 'proj-17', 'proj-13', 'proj-27', 'proj-28'],
    faqs: [
      {
        question: 'What types of YouTube channels does Vexa Media edit for?',
        answer:
          'We edit talking-head business and education channels, tech deep dives, creator documentaries, video essays, real estate media, and interview-driven shows for clients across the USA, UK, Canada, Australia, and Europe.'
      },
      {
        question: 'How do I send large raw YouTube footage files to Vexa Media?',
        answer:
          'Clients upload raw camera files, screen recordings, and brand assets via shared Google Drive, Frame.io, or Dropbox folders. Our team organizes footage and syncs multi-cam tracks before cutting begins.'
      },
      {
        question: 'Do you match an existing channel editing style?',
        answer:
          'Yes. During onboarding, we review your top-performing videos, typography, color profile, and pacing preferences to build a repeatable editing blueprint for your channel.'
      },
      {
        question: 'How many revision rounds are included?',
        answer:
          'Every YouTube edit includes structured timestamped review rounds so you can fine-tune pacing, graphics, or music cues before final export.'
      }
    ],
    relatedServiceSlugs: [
      'short-form-video-editing',
      'podcast-video-editing',
      'social-media-video-editing'
    ],
    relatedBlogSlugs: [
      'youtube-video-editing-tips-for-creators',
      'how-video-editing-improves-audience-retention',
      'how-to-choose-the-right-video-editor'
    ]
  },
  {
    slug: 'podcast-video-editing',
    path: '/services/podcast-video-editing',
    seoTitle: 'Podcast Video Editing Services | Vexa Media',
    seoDescription:
      'Turnkey multi-camera podcast video editing, vocal audio cleanup, branded lower-thirds, and viral short clips for podcasters worldwide by Vexa Media.',
    h1: 'Podcast Video Editing Services for Multi-Cam Shows & Audio Clarity',
    eyebrow: 'Video Podcast Post-Production',
    heroSummary:
      'Turn raw multi-camera podcast recordings into broadcast-ready YouTube episodes and short-form social clips without spending hours syncing tracks or fixing room echo.',
    overviewParagraphs: [
      'Video podcasts succeed on YouTube and Spotify when the conversation feels effortless to watch and crisp to listen to. Unsynced cameras, uneven microphone levels, awkward pauses, and static wide shots cause viewers to tune out within the first few minutes.',
      'Vexa Media handles end-to-end podcast post-production for founders, media networks, and independent hosts. We sync every camera angle and audio stem, build natural speaker-driven switching, clean up vocal acoustics, add branded lower-thirds and chapter markers, and extract high-impact vertical highlights ready for Reels, Shorts, and TikTok.'
    ],
    whoItIsFor: [
      'Founder, investor, and B2B interview podcasts publishing full episodes on YouTube',
      'Multi-host creator shows recorded in studio or remotely via Riverside and SquadCast',
      'Health, finance, and psychology podcasts turning long conversations into daily short clips',
      'Media agencies managing recurring weekly podcast calendars'
    ],
    benefits: [
      {
        title: 'Multi-Camera Angle Switching',
        description:
          'Natural cuts between host close-ups, guest cameras, and two-shot wide angles keep long conversations visually dynamic.'
      },
      {
        title: 'Studio-Grade Vocal Mastering',
        description:
          'Noise reduction, mouth-click cleanup, room-echo control, and LUFS loudness normalization across every microphone.'
      },
      {
        title: 'Branded Show Packaging',
        description:
          'Custom intro cold-opens, guest name lower-thirds, topic banners, and picture-in-picture reaction layouts.'
      },
      {
        title: 'Built-In Short-Form Clip Extraction',
        description:
          'We identify the sharpest insights from each episode and deliver vertical 9:16 clips formatted for organic discovery.'
      }
    ],
    deliverables: [
      'Multi-cam timeline synchronization (2 to 4+ camera feeds)',
      'Vocal cleanup, EQ, compression, and LUFS mastering',
      'Cold-open teaser hook edited from top episode moments',
      'Animated guest lower-thirds, episode titles, and chapter graphics',
      'Contextual B-roll or screenshot overlays during cited topics',
      '3–5 vertical 9:16 social highlight clips with animated captions'
    ],
    workflowNote:
      'Send multi-track video and WAV audio files from your studio or remote recorder; receive a full 16:9 YouTube master plus vertical promotional clips on a predictable weekly schedule.',
    portfolioProjectIds: ['proj-4', 'proj-11', 'proj-29', 'proj-30', 'proj-31'],
    faqs: [
      {
        question: 'Can you edit remote podcasts recorded on Riverside, Zencastr, or Zoom?',
        answer:
          'Yes. We work with both multi-camera physical studio recordings and separate-track remote recordings, syncing all speaker video and audio stems accurately.'
      },
      {
        question: 'Do you remove filler words, long pauses, and technical interruptions?',
        answer:
          'We tighten pacing by removing false starts, extended silence, and recording hiccups while keeping the natural cadence and authenticity of the conversation intact.'
      },
      {
        question: 'Are short-form social clips included with podcast editing?',
        answer:
          'Yes. Our podcast packages can combine full-episode YouTube editing with curated vertical Reels, YouTube Shorts, and LinkedIn clips.'
      },
      {
        question: 'Can you deliver both audio-only and 4K video masters?',
        answer:
          'Yes. We export the finished 16:9 video master alongside a mastered stereo audio file ready for Apple Podcasts, Spotify, and RSS distribution.'
      }
    ],
    relatedServiceSlugs: [
      'youtube-video-editing',
      'short-form-video-editing',
      'social-media-video-editing'
    ],
    relatedBlogSlugs: [
      'podcast-video-editing-best-practices',
      'long-form-vs-short-form-video-editing',
      'how-video-editing-improves-audience-retention'
    ]
  },
  {
    slug: 'short-form-video-editing',
    path: '/services/short-form-video-editing',
    seoTitle: 'Short-Form Video Editing Services | Reels, Shorts & TikTok | Vexa Media',
    seoDescription:
      'High-retention short-form video editing for Instagram Reels, YouTube Shorts, and TikTok. Kinetic captions, hook pacing, and sound design by Vexa Media.',
    h1: 'Short-Form Video Editing Services for Reels, Shorts & TikTok',
    eyebrow: 'Vertical Growth Editing',
    heroSummary:
      'Capture attention in the first two seconds with high-velocity vertical video editing engineered for Instagram Reels, YouTube Shorts, and TikTok.',
    overviewParagraphs: [
      'Short-form platforms reward clarity, momentum, and replay value. If the opening frame feels static or captions are hard to read on mobile screens, viewers swipe past before your message lands.',
      'Vexa Media edits vertical talking-head clips, luxury real estate reels, founder insights, and motion-heavy explainers designed for mobile feeds. We combine tight pause-free cutting, custom kinetic typography, 3D motion accents, speed ramping, and tactile sound effects while keeping every graphic inside platform-safe margins.'
    ],
    whoItIsFor: [
      'Personal brands, founders, and executives publishing daily Reels and Shorts',
      'Real estate agents and luxury property marketers showcasing listings with speed ramps and callouts',
      'Creators repurposing long-form podcasts and interviews into viral vertical clips',
      'DTC and SaaS marketing teams running organic and paid short-form campaigns'
    ],
    benefits: [
      {
        title: '0–3 Second Hook Optimization',
        description:
          'Opening framing, visual motion, and bold headline text stop the scroll immediately.'
      },
      {
        title: 'Custom Kinetic Captions',
        description:
          'Hand-timed animated subtitles emphasize key phrases and keep sound-off mobile viewers watching.'
      },
      {
        title: '3D Motion & Visual B-Roll',
        description:
          'After Effects callouts, UI overlays, and cutaways turn talking-head clips into dynamic visual stories.'
      },
      {
        title: 'Platform Safe-Zone Precision',
        description:
          'Every subtitle, graphic, and title card is positioned cleanly away from TikTok, Reels, and Shorts UI buttons.'
      }
    ],
    deliverables: [
      '9:16 vertical master optimized for Instagram Reels, YouTube Shorts, and TikTok',
      'Frame-accurate jump cuts and breath/dead-air removal',
      'Custom animated captions and emphasis typography',
      'Motion graphics, speed ramps, and contextual B-roll overlays',
      'Punchy whooshes, risers, bass hits, and clean vocal EQ',
      'Clean non-watermarked exports ready for cross-platform posting'
    ],
    workflowNote:
      'Batch-friendly turnarounds allow creators and agencies to submit raw vertical takes or long recordings once a week and receive ready-to-publish reels.',
    portfolioProjectIds: ['proj-1', 'proj-3', 'proj-7', 'proj-20', 'proj-21', 'proj-22'],
    faqs: [
      {
        question: 'Can you edit both talking-head Reels and fast-paced Real Estate Reels?',
        answer:
          'Yes. Our portfolio includes high-retention talking-head shorts with After Effects 3D motion graphics as well as speed-ramped luxury real estate listing reels.'
      },
      {
        question: 'Do you make sure captions do not get covered by TikTok or Instagram icons?',
        answer:
          'Yes. Every vertical edit is checked against Reels, Shorts, and TikTok UI safe zones so captions and headlines remain fully readable.'
      },
      {
        question: 'Can you pull short-form clips from our long-form YouTube videos?',
        answer:
          'Yes. We can identify strong standalone hooks from long-form videos or podcasts and re-edit them into native 9:16 vertical clips.'
      },
      {
        question: 'What is the typical turnaround for short-form edits?',
        answer:
          'Single vertical edits are typically delivered within 24–48 hours, with structured weekly batch schedules for recurring monthly retainers.'
      }
    ],
    relatedServiceSlugs: [
      'social-media-video-editing',
      'youtube-video-editing',
      'podcast-video-editing'
    ],
    relatedBlogSlugs: [
      'long-form-vs-short-form-video-editing',
      'how-video-editing-improves-audience-retention',
      'why-professional-video-editing-matters'
    ]
  },
  {
    slug: 'corporate-video-editing',
    path: '/services/corporate-video-editing',
    seoTitle: 'Corporate Video Editing Services | Brand & B2B Films | Vexa Media',
    seoDescription:
      'Professional corporate video editing for businesses, startups, and executive teams. Case studies, product demos, keynotes, and documentary-style brand films.',
    h1: 'Corporate Video Editing Services for Businesses, Startups & Brands',
    eyebrow: 'B2B & Brand Post-Production',
    heroSummary:
      'Elevate brand credibility with polished corporate video editing for founder stories, client case studies, product walkthroughs, and executive communications.',
    overviewParagraphs: [
      'B2B buyers, enterprise prospects, and investors judge brand authority within moments of pressing play. Unbalanced color, muddy conference audio, or generic templates undermine even the strongest product message.',
      'Vexa Media serves technology startups, agencies, and established companies across North America, the UK, Australia, and Europe with reliable corporate post-production. We blend documentary storytelling, clean brand motion graphics, software UI callouts, and confidential NDA-protected workflows to deliver executive-ready video assets.'
    ],
    whoItIsFor: [
      'SaaS and technology companies producing product launch films and UI walkthroughs',
      'B2B marketing teams editing customer case studies and testimonial documentaries',
      'Leadership teams turning conference keynotes and town halls into crisp digital assets',
      'Creative and marketing agencies seeking an overflow post-production partner under NDA'
    ],
    benefits: [
      {
        title: 'Strict Brand Guideline Alignment',
        description:
          'Fonts, color palettes, lower-thirds, and pacing are tailored to match your company visual identity.'
      },
      {
        title: 'Clean UI & Data Storytelling',
        description:
          'Screen recordings, product dashboards, and metrics are framed with smooth motion zoom and clear callouts.'
      },
      {
        title: 'NDA & Asset Confidentiality',
        description:
          'We respect enterprise NDAs before handling pre-launch footage, executive briefings, or proprietary product demos.'
      },
      {
        title: 'Multi-Format Campaign Exports',
        description:
          'Receive widescreen 16:9 web masters alongside 1:1 or 9:16 social cutdowns from the same shoot.'
      }
    ],
    deliverables: [
      'Executive brand films, founder stories, and customer case studies',
      'Multi-cam event, keynote, and webinar post-production',
      'Color matching and cinematic Rec.709 grading across mixed cameras',
      'Custom lower-thirds, animated statistics, and UI walkthrough callouts',
      'Noise cleanup, corporate music licensing, and broadcast-level audio mix',
      '16:9 web/presentation masters plus optional social cutdowns'
    ],
    workflowNote:
      'Every corporate project starts with a creative brief and brand asset check, followed by organized milestone previews and punctual delivery for launch deadlines.',
    portfolioProjectIds: ['proj-8', 'proj-6', 'proj-13', 'proj-18', 'proj-19', 'proj-28'],
    faqs: [
      {
        question: 'Does Vexa Media sign NDAs for confidential corporate footage?',
        answer:
          'Yes. Confidentiality is built into our workflow, and we sign mutual or client NDAs prior to accessing unreleased product demos or internal company recordings.'
      },
      {
        question: 'Can you edit footage shot across different cameras or remote employees?',
        answer:
          'Yes. We color-match mixed camera profiles, balance varied microphone recordings, and unify everything with consistent brand motion graphics.'
      },
      {
        question: 'What kinds of corporate videos do you edit?',
        answer:
          'We edit company brand documentaries, SaaS product explainers, client testimonial case studies, founder interviews, keynote recaps, and LinkedIn executive videos.'
      },
      {
        question: 'Can our marketing team review drafts with frame-accurate comments?',
        answer:
          'Yes. We support structured review feedback so stakeholders can leave timestamped notes cleanly across revision rounds.'
      }
    ],
    relatedServiceSlugs: [
      'social-media-video-editing',
      'youtube-video-editing',
      'podcast-video-editing'
    ],
    relatedBlogSlugs: [
      'why-professional-video-editing-matters',
      'how-to-choose-the-right-video-editor',
      'how-video-editing-improves-audience-retention'
    ]
  },
  {
    slug: 'social-media-video-editing',
    path: '/services/social-media-video-editing',
    seoTitle: 'Social Media Video Editing Services | Multi-Platform Video | Vexa Media',
    seoDescription:
      'Strategic social media video editing and content repurposing for brands and creators across YouTube, Instagram, LinkedIn, and TikTok by Vexa Media.',
    h1: 'Social Media Video Editing Services Built for Multi-Platform Reach',
    eyebrow: 'Cross-Platform Content Engine',
    heroSummary:
      'Turn raw shoots, webinars, and long-form videos into a consistent library of platform-native videos tailored for YouTube, Instagram, LinkedIn, and TikTok.',
    overviewParagraphs: [
      'Publishing one video in a single aspect ratio leaves reach on the table. Each platform has its own viewer behavior: LinkedIn audiences respond to clean executive takeaways and readable captions, Instagram Reels rewards visual polish and rhythm, and YouTube Shorts thrives on fast curiosity loops.',
      'Vexa Media provides ongoing social media video editing and content repurposing so creators and brands can maintain high output without sacrificing craft. We extract the strongest moments from your existing recordings or raw campaign shoots and package them in the exact dimensions, pacing, and visual hierarchy each social feed demands.'
    ],
    whoItIsFor: [
      'Growing brands building consistent multi-channel presence on Instagram, LinkedIn, TikTok, and YouTube',
      'Founders turning webinars, podcasts, and long interviews into a full month of social videos',
      'Marketing agencies needing dependable monthly social editing capacity',
      'E-commerce, real estate, and hospitality brands running ongoing social campaigns'
    ],
    benefits: [
      {
        title: 'Multi-Ratio Native Formatting',
        description:
          'Deliverables tailored to 9:16 vertical, 4:5 feed, 1:1 square, and 16:9 widescreen without awkward cropping.'
      },
      {
        title: 'High-ROI Content Repurposing',
        description:
          'Transform one 60-minute recording session into weeks of standalone social clips and micro-stories.'
      },
      {
        title: 'Scroll-Stopping Motion & Captions',
        description:
          'On-brand headlines, clean subtitles, and visual cutaways built for sound-off and sound-on viewing.'
      },
      {
        title: 'Predictable Calendar Output',
        description:
          'Batch workflows keep your content pipeline full ahead of scheduled publishing dates.'
      }
    ],
    deliverables: [
      'Timestamp curation from long-form videos, webinars, or raw shoots',
      'Platform-native edits in 9:16, 4:5, 1:1, and 16:9 ratios',
      'Branded headline bars, animated captions, and motion overlays',
      'Color grading and cohesive audio leveling across every clip',
      'Organized cloud delivery folders structured by week or campaign'
    ],
    workflowNote:
      'Ideal for monthly retainers: share your raw recordings or long-form backlog once, and our editors curate, cut, caption, and polish a steady stream of social-ready assets.',
    portfolioProjectIds: ['proj-22', 'proj-23', 'proj-24', 'proj-25', 'proj-34', 'proj-35'],
    faqs: [
      {
        question: 'What is the difference between Short-Form Editing and Social Media Video Editing?',
        answer:
          'Short-Form Video Editing focuses specifically on high-velocity vertical Reels, Shorts, and TikToks, while Social Media Video Editing covers broader multi-platform output—including 4:5 LinkedIn feed cuts, 1:1 promos, and repurposing long-form assets across channels.'
      },
      {
        question: 'Can you repurpose a single webinar or podcast into a month of social content?',
        answer:
          'Yes. Content repurposing is one of our core strengths—we review your long-form footage, pull the sharpest hooks and stories, and edit them into standalone social clips.'
      },
      {
        question: 'Do you customize subtitles and fonts to match our brand colors?',
        answer:
          'Yes. We apply your brand typography, color palette, and logo rules so your social feed looks unified and recognizable.'
      },
      {
        question: 'Do you work with international time zones?',
        answer:
          'Yes. Vexa Media works with clients across the USA, UK, Canada, Australia, and Europe using streamlined asynchronous review workflows and scheduled strategy calls.'
      }
    ],
    relatedServiceSlugs: [
      'short-form-video-editing',
      'corporate-video-editing',
      'youtube-video-editing'
    ],
    relatedBlogSlugs: [
      'long-form-vs-short-form-video-editing',
      'why-professional-video-editing-matters',
      'how-to-choose-the-right-video-editor'
    ]
  }
];

export const getServiceBySlug = (slug: string): ServicePageData | undefined =>
  servicePages.find((service) => service.slug === slug);

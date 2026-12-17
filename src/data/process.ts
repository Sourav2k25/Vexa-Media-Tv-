import { ProcessStep } from '../types';

export const processSteps: ProcessStep[] = [
  {
    step: '01',
    number: 'Step 01',
    title: 'Send Your Footage',
    description: 'Upload raw camera files, screen captures, voice tracks, and brand guidelines to our high-speed secure cloud repository.',
    details: [
      'Google Drive, Frame.io, Dropbox, or direct S3 upload',
      'Asset checklist provided to guarantee all b-roll & audio is captured',
      'Automatic media integrity and sync check'
    ]
  },
  {
    step: '02',
    number: 'Step 02',
    title: 'We Understand Your Vision',
    description: 'We align on tone, target audience, key retention hooks, pacing style, and required deliverables before touching the timeline.',
    details: [
      'Briefing call or streamlined intake questionnaire',
      'Target retention goals and channel benchmarks established',
      'Visual references and aesthetic alignment'
    ]
  },
  {
    step: '03',
    number: 'Step 03',
    title: 'Editing & Creative Direction',
    description: 'Our senior lead editors construct the assembly, refine pacing, design sound fx, color grade, and layer custom motion graphics.',
    details: [
      'A-Roll narrative curation & dead air elimination',
      'Precision pacing, sound design, and custom graphic overlays',
      'Platform-optimized color grading & audio mastering'
    ]
  },
  {
    step: '04',
    number: 'Step 04',
    title: 'Review & Revisions',
    description: 'Review the rough cut directly in a modern review player with frame-accurate timestamped feedback and lightning-fast turnaround.',
    details: [
      'Frame-accurate timestamp commenting for seamless notes',
      'Organized revision cycles with 24–48 hour turnaround',
      'Direct communication channel with your dedicated editor'
    ]
  },
  {
    step: '05',
    number: 'Step 05',
    title: 'Final Delivery',
    description: 'Receive full-resolution master exports, social cutdowns, thumbnail stills, and project archives ready to publish and perform.',
    details: [
      'Master ProRes and high-bitrate Web H.264/H.265 files',
      'Clean unburned caption versions and audio stems',
      'Organized archive for future repurposing'
    ]
  }
];

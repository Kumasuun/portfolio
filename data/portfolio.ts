// All home page copy lives here. Edit text in this file; the layout updates itself.
// A `null` link means "not ready yet": the page shows a plain label instead of a broken link.

export type Project = {
  id: string;
  company: string;
  role: string;
  status: string;
  /** Each entry is one line of the headline on wide screens. */
  headline: string[];
  description: string;
  /** `figure` is shown large and highlighted; `text` follows it on the same line. */
  outcomes: { figure: string; text: string }[];
  image: string;
  imageAlt: string;
  href: string | null;
};

export const site = {
  name: 'Kimberly Ukura',
  eyebrow: '4 years experience · Manchester, UK',
  // The line above this one, "Humans first", is in components/sections/Hero.tsx because part of it is underlined.
  positioning: 'I care about building trust so people and AI can work well together.',
  email: 'taciakimberly001@gmail.com',
  resumeUrl: null as string | null,
  linkedInUrl: 'https://www.linkedin.com/in/kimberly-ukura/',
  behanceUrl: 'https://www.behance.net/kumasuun',
  mediumUrl: 'https://medium.com/@KreativeKravings',
  // Set to false to remove the cartoon cursor.
  customCursor: true,
  availability: 'Open to UX and product design roles, remote or hybrid.',
};

export const projects: Project[] = [
  {
    id: 'testamy',
    company: 'Testamy',
    role: 'Product designer',
    status: 'Shipped',
    headline: ['Building candidate trust in', 'AI-powered recruitment'],
    description:
      'I designed the candidate side of an AI interview platform, including how it recovers from failure.',
    outcomes: [
      { figure: '20,000+', text: 'candidates signed up in 6 months' },
      { figure: '15% → 0%', text: 'of candidates accidentally signing up as employers.' },
    ],
    image: '/images/project-testamy.webp',
    imageAlt: 'Testamy candidate dashboard showing applications, assessments and upcoming interviews',
    href: '/work/testamy',
  },
  {
    id: 'bias-detection',
    company: 'Research project',
    role: 'Designer and developer',
    status: 'Responsible AI prototype',
    headline: ['Tackling bias in job', 'advertisements through AI'],
    description:
      'I designed and built a tool that flags biased wording in job ads and suggests alternatives.',
    outcomes: [
      { figure: '<1 minute', text: 'to review and revise a job advert' },
      { figure: '1 click', text: 'to replace potentially biased language' },
    ],
    image: '/images/project-bias-detection.webp',
    imageAlt: 'Job advert editor highlighting biased words, with a fairness score and suggested replacements',
    href: '/work/bias-detection',
  },
  {
    id: 'heineken',
    company: 'Heineken Cider Circuit',
    role: 'Designer',
    status: 'Hackathon',
    headline: ['Helping engineers prevent', 'unplanned production downtime'],
    description:
      'I designed a unified dashboard that helps engineers monitor equipment health, prioritise critical alerts and identify potential failures across production lines, even while on the move.',
    outcomes: [
      { figure: '1 dashboard', text: 'replacing multiple monitoring systems' },
      { figure: '400+', text: 'data streams organised into 3 alert levels' },
    ],
    image: '/images/project-heineken.webp',
    imageAlt: 'Dark dashboard showing machine alerts, upcoming maintenance and plant health for a Heineken site',
    href: '/work/heineken',
  },
];

export const about = {
  heading: 'I’ve never stopped listening to people.',
  body: 'I began as a user researcher, running usability research with school children on an open-source education product. Since then, I’ve designed client products, an e-commerce ads platform, and most recently led product design on an AI hiring platform. Every step has kept me close to the people I design for.',
  experience: [
    { dates: 'Apr 2024 – Sep 2026', role: 'Lead Product Designer, Testamy', detail: 'AI hiring platform, web and mobile' },
    { dates: 'May – Dec 2023', role: 'Product Designer, Insidemarket.ng', detail: 'E-commerce ads platform' },
    { dates: 'Jan – May 2023', role: 'Product Designer, Heracules', detail: 'Client products across web and mobile' },
    { dates: 'Oct – Dec 2022', role: 'User Researcher, Oppia Foundation', detail: 'Open-source education product, usability research with school children' },
  ],
};

export const testimonial = {
  paragraphs: [
    'I’ve had the pleasure of working alongside Kimberly on Testamy, and she consistently impresses me with her thoughtful approach, meticulous research, and deep understanding of the consumer journey. Her ability to seamlessly blend creativity and user-centered design has noticeably elevated our product experience. Any team would greatly benefit from her innovative perspective and dedication.',
    'Highly recommend!',
  ],
  attribution: 'Peter Olom · CTO · Testamy',
};

export const tools = [
  { name: 'Figma', icon: '/icons/figma.svg', width: 24 },
  { name: 'Framer', icon: '/icons/framer.svg', width: 24 },
  { name: 'ChatGPT', icon: '/icons/chatgpt.svg', width: 36 },
  { name: 'Claude', icon: '/icons/claude.svg', width: 36 },
  { name: 'Miro', icon: '/icons/miro.svg', width: 36 },
  { name: 'Maze', icon: '/icons/maze.svg', width: 39 },
  { name: 'Hotjar', icon: '/icons/hotjar.svg', width: 32 },
  { name: 'Notion', icon: '/icons/notion.svg', width: 34 },
];

export const events = [
  { image: '/images/event-natter-talk-v3.webp', caption: 'Sharing reflections on communication at the Natter UX event', alt: 'Kimberly speaking in front of a wall of handwritten speech-bubble notes' },
  { image: '/images/event-women-in-tech-panel-v3.webp', caption: 'Moderating the Women in Tech panel at UoGM', alt: 'Kimberly holding a microphone, seated with a row of panellists' },
  { image: '/images/event-ieee-recognition-2x.webp', caption: 'Receiving IEEE Women in Engineering recognition', alt: 'Kimberly holding a certificate beside the presenter, in front of a stage' },
  { image: '/images/event-natter-prototype-v3.webp', caption: 'Testing a prototype at Natter UX event', alt: 'Kimberly at a laptop, laughing with another attendee during a prototype test' },
  { image: '/images/event-northern-ux-audience.webp', caption: 'Opening the Northern UX Manchester event, which I helped organise', alt: 'Kimberly at a lectern in a green NUX T-shirt, beside a welcome slide, speaking to a seated audience' },
  { image: '/images/event-ieee-ai-v3.webp', caption: 'Volunteering at an IEEE AI event', alt: 'Back of a T-shirt reading “Let’s Shape the Future of AI Together!”' },
];

import type { Badge, Win, Stat } from './types';

export const hero = {
  bio: [
    "I'm a junior software engineer. I build full-stack products with React, Angular and Laravel, and these days I work with AI agents in the loop.",
    'I win hackathons on twenty-hour clocks, then ship the real thing for people to actually use.',
  ],
  portrait: { src: '/images/portrait.png', alt: 'Nicko Balmes holding the OpenIT CodeFest 1st place trophy' },
};

/** Recognition row under the hero (like an affiliations strip). */
export const badges: Badge[] = [
  { title: 'OpenIT', sub: 'Champion · 2025', href: '/hackathons#openit-nov-2025' },
  { title: 'STI Lucena', sub: 'Service awardee', href: '/about#recognition' },
  { title: 'CS Thesis', sub: 'Excellence · 2026', href: '/about#recognition' },
];

export const stats: Stat[] = [
  { value: '7', label: 'Hackathons', href: '/hackathons' },
  { value: '3', label: 'Engineering roles', href: '/#experience' },
  { value: '11', label: 'Certificates', href: '/#certificates' },
];

export const featured = {
  tag: 'Champion',
  kind: 'Hackathon',
  title: 'Alertify',
  body: 'Twenty hours to build a real-time earthquake alert system: live USGS data, SMS warnings and AI-suggested next steps. Took the title at OpenIT Hackathon, November 2025.',
  cta: 'Read the build →',
  href: '/work/alertify',
  image: { src: '/images/projects/alertify.jpg', alt: 'The Alertify team at OpenIT Hackathon' },
};

/** Numbered home sections; order here is the order on the page. */
export const sections = {
  work: { title: 'work', all: 'All projects →', href: '/work' },
  experience: { title: 'experience', all: 'Full history →', href: '/about#experience' },
  hackathons: { title: 'hackathons', all: 'All hackathons →', href: '/hackathons' },
  certificates: { title: 'certificates', all: 'All certificates →', href: '/about#certificates' },
  recommendations: { title: 'recommendations', all: 'More →', href: '/about#recommendations' },
  github: { title: 'github', all: '@Congroooooo ↗', href: 'https://github.com/Congroooooo' },
};

export const stackPreview = {
  title: 'Stack',
  all: 'View all →',
  href: '/about#skills',
  items: ['TypeScript', 'React', 'Next.js', 'Angular', 'Ionic', 'Laravel', 'Node.js', 'PostgreSQL', 'MySQL', 'Tailwind CSS', 'Docker', 'Claude Code'],
};

export const wins: Win[] = [
  { placement: 'Champion', event: 'OpenIT Hackathon', meta: 'Nov 2025 · Alertify', hackathonId: 'openit-nov-2025' },
  { placement: '2nd Runner-Up', event: 'FEU Create & Conquer', meta: 'Jun 2025 · PrepTalk AI', hackathonId: 'feu-2025' },
  { placement: 'Top 10', event: 'UP Diliman — Hack The Flood', meta: '2025', hackathonId: 'hack-the-flood-2025' },
  { placement: 'Top 10', event: 'Innolympics', meta: '2026 · Track', hackathonId: 'innolympics-2026' },
];

export const sidebar = {
  pages: [
    { label: 'Work', href: '/work' },
    { label: 'Hackathons', href: '/hackathons' },
    { label: 'About', href: '/about' },
  ],
  sections: [
    { label: 'Projects', href: '/#work' },
    { label: 'Experience', href: '/#experience' },
    { label: 'Stack', href: '/#stack' },
    { label: 'Hackathons', href: '/#hackathons' },
    { label: 'Certificates', href: '/#certificates' },
    { label: 'Recommendations', href: '/#recommendations' },
  ],
  contactLine: 'For work, collabs & everything else, reach me at',
  cvLabel: 'Download CV',
};

export const workPage = {
  title: 'Work',
  intro: "Seven projects, from twenty-hour hackathon builds to client sites and a campus system. Each one started as somebody's problem.",
  filters: ['All', 'Hackathon', 'Client', 'Academic'] as const,
};

export const hackathonsPage = {
  title: 'Hackathons',
  intro: 'Twenty-hour clocks, strangers for judges and a demo that has to work. Seven times since 2025.',
  summary: '7 hackathons · 1 championship · 1 podium · 2 top-ten finishes',
  certificatesLink: 'See the certificates →',
};

export const aboutPage = {
  title: 'About',
  summary: 'Junior Software Engineer and Computer Science graduate working across full-stack web development, responsive UI, backend APIs and software delivery. I build with modern JavaScript frameworks, Laravel, databases and cloud deployment, and work with engineering teams on AI-integrated applications. Recognized for leadership, academic excellence and competitive hackathon results.',
  meta: 'Mauban, Quezon · BSCS 2026 · Open to collaborations',
  cvLabel: 'Download CV',
  interests: ['Full-stack application engineering', 'AI-enhanced software development', 'Agent orchestration', 'Software architecture', 'Developer tooling', 'UI/UX engineering'],
};

export const notFound = {
  headline: "This page didn't ship.",
  body: 'The link is broken or the page moved.',
  button: '← Back home',
};

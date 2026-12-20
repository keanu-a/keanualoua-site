import { Project } from '@/types/project';

/**
 * Canonical project data. `about/page.tsx` and `projects/page.tsx` still keep
 * their own local copies for now (they migrate to this file in their own
 * redesign pass) — this is the home page's source of truth.
 */
export const projects: Project[] = [
  {
    slug: 'kyyros',
    projectName: 'Kyyros',
    role: 'Founding Engineer',
    year: '2026-Present',
    bgImage: '/projects/kyy-cover.webp',
    techStack: [
      'TypeScript',
      'Next.js',
      'Java',
      'Spring Boot',
      'PostgreSQL',
      'Shadcn',
      'Docker',
    ],
    desc: 'A video platform that allows users to comment on specific timestamps of videos. A full stack platform using Next.js for the frontend and Spring Boot for the backend, utilizing Mux for video processing and streaming.',
    link: 'https://kyyros.com/',
    github: 'https://github.com/keanu-a/kyyros',
    featured: true,
  },
  {
    slug: 'easy-tagalog',
    projectName: 'Easy Tagalog',
    role: 'Founding Engineer',
    year: '2024-2025',
    bgImage: '/projects/et-cover.webp',
    techStack: [
      'TypeScript',
      'Next.js',
      'Java',
      'Spring Boot',
      'PostgreSQL',
      'Shadcn',
      'Docker',
    ],
    desc: 'Aiming to fill market gap in effective learning for Tagalog. Developed a full stack language learning platform using Next.js for the frontend and Spring Boot for the backend. Currently supports 400+ translations.',
    link: 'https://easytagalog.com/',
    github: 'https://github.com/keanu-a/easy-tagalog-frontend',
    featured: true,
  },
  {
    slug: 'lambda-psi-rho',
    projectName: 'Lambda Psi Rho',
    role: 'Web Developer',
    year: '2025',
    bgImage: '/projects/lpr-cover.webp',
    techStack: ['TypeScript', 'React.js', 'Shadcn'],
    desc: "Revamped Lambda Psi Rho's landing page from Jekyll to React.js, modernizing their digital presence with animations using Motion, and increasing the organization's credibility.",
    link: 'https://www.lambdapsirho.org/',
    github: 'https://github.com/keanu-a/lpr-website',
  },
  {
    slug: 'lvk9f',
    projectName: 'The Las Vegas K-9 Foundation',
    role: 'Web Developer',
    year: '2023-2025',
    bgImage: '/projects/lvk9f-cover.webp',
    techStack: ['TypeScript', 'React.js', 'Stripe'],
    desc: 'Developed the website at the time for a new upcoming non-profit organization using React.js. Integrated Stripe allowing the organization to raise over $4000 in donations. Deployed on vercel for seamless CI/CD and easy analytics tracking.',
    github: 'https://github.com/keanu-a/the-lvk9f',
    link: 'https://www.lasvegask9foundation.org/about-us',
    featured: true,
  },
  {
    slug: 'muver',
    projectName: 'Muver',
    role: 'Fullstack Engineer',
    year: '2023',
    bgImage: '/projects/muver-cover.webp',
    techStack: ['TypeScript', 'React.js', 'Express.js', 'MongoDB', 'Docker'],
    desc: 'Worked in a team of 7 to develop a full stack logistics platform for users to connect and create an economy for moving. My focus was on creating the backend using Express.js with connection to our NoSQL database hosted on MongoDB.',
    github: 'https://github.com/Uber-for-Moving-Trucks/muver',
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

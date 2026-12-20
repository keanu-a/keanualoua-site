import { WorkEntry } from '@/types/work';

/**
 * Canonical work history. `about/page.tsx` keeps its own local copy for now
 * (it migrates to this file in its own redesign pass) — this is the home
 * page's source of truth.
 */
export const work: WorkEntry[] = [
  {
    title: 'AI Expert Contributor',
    company: 'Snorkel AI',
    from: 'Jun 2026 - Present',
    desc: 'Training AI models on challenging coding tasks',
    src: '/work/snorkel-logo.webp',
    altText: 'Snorkel AI logo',
    featured: true,
  },
  {
    title: 'Software Engineering Resident',
    company: 'Netlify',
    from: 'Jul 2025 - Oct 2025',
    desc: "I was part of Netlify's Pod Experience team, collaborating with engineers globally to refactor internal systems, manage dependency updates, and ship React frontend improvements used on the Netlify platform.",
    src: '/work/netlify-logo.png',
    altText: 'Netlify logo',
    featured: true,
  },
  {
    title: 'Software Engineer Intern',
    company: 'ANA Inc.',
    from: 'Nov 2024 - Apr 2025',
    desc: 'I contributed over 5,000 lines of production code across three systems. I modernized embedded software, built multi-threaded systems using protocols like UDP, Modbus, and MQTT. I also containerized systems with Docker and collaborated in an agile team on code reviews and sprint planning.',
    src: '/work/ana-logo.png',
    altText: 'ANA Inc. logo',
    featured: true,
  },
  {
    title: 'Web Developer',
    company: 'Freelance',
    from: 'Sep 2023 - Present',
    desc: 'I built and deployed responsive websites for the Las Vegas K-9 Foundation and Lambda Psi Rho fraternity using React.js. I designed UI mockups in Figma, iterated with stakeholders, and integrated Stripe for real-time donations, helping the foundation raise over $4,000.',
    src: '/work/freelance-logo.png',
    altText: 'Freelance logo',
  },
  {
    title: 'Project Manager Intern',
    company: 'Ntooitive Digital',
    from: 'Mar 2024 - May 2024',
    desc: 'During my internship, I boosted reporting metrics by over 170% by building interactive dashboards using ACS data. I also automated internal tools using Python and Playwright, reducing research and forecasting time by nearly 50%, and enhanced audience targeting by removing 23.5% of outliers via proprietary APIs.',
    src: '/work/ntooitive-logo.webp',
    altText: 'Ntooitive Digital logo',
  },
  {
    title: 'Undergraduate Teaching Assistant',
    company: 'University of Nevada, Las Vegas',
    from: 'Jan 2024 - May 2024',
    desc: 'I supported students in a compiler theory course by leading weekly office hours, reviewing assignments, and mentoring them through challenging topics like recursive descent parsing, semantic analysis, and building compilers in C++, Python, and Groovy.',
    src: '/work/unlv-logo.png',
    altText: 'University of Nevada, Las Vegas logo',
  },
  {
    title: 'Private Tutor',
    company: 'Freelance',
    from: 'Apr 2022 - Jul 2022',
    desc: 'I privately tutored students in web development, helping them grasp HTML, CSS, JavaScript, and programming fundamentals. I guided them through assignments and personal projects, focusing on real-world skills and problem-solving techniques.',
    src: '/work/freelance-logo.png',
    altText: 'Freelance logo',
  },
];

export const featuredWork = work.filter((w) => w.featured);

export interface Project {
  slug: string;
  projectName: string;
  role: string;
  /** e.g. "2026-Present" or "2023" */
  year: string;
  bgImage: string;
  techStack: string[];
  desc: string;
  link?: string;
  github?: string;
  /** Shown in the home page "Selected work" rows */
  featured?: boolean;
}

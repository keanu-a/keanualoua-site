export interface WorkEntry {
  title: string;
  company: string;
  /** e.g. "Jul 2025 - Oct 2025" */
  from: string;
  desc: string;
  src: string;
  altText: string;
  /** Shown in the home page employer logo row */
  featured?: boolean;
}

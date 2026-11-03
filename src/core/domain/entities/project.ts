export type ProjectCategory =
  | 'Web Development'
  | 'Backend Development'
  | 'Systems Programming'
  | 'Game Development'
  | 'Automation'
  | 'Open Source';

export type ProjectStatus = 'Completed' | 'In Progress' | 'Prototype' | 'Maintained';

export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  categories: ProjectCategory[];
  technologies: string[];
  status: ProjectStatus;
  repositoryUrl: string;
  demoUrl?: string;
  image?: string;
  featured?: boolean;
  problemStatement?: string;
  architectureDetails?: string;
  challenges?: string[];
}

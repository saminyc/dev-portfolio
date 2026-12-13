
// Profile and Experience types for the portfolio data
export interface Profile {
  name: string;
  role: string;
  bio: string;
  email: string;
  location: string;
  availableForWork: boolean;
  resumeUrl: string;
  githubUrl: string;
  linkedinUrl: string;
}

export interface Experience {
  id: number;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string[];
  technologies: string[];
  companyUrl?: string;
}

// Project type for the portfolio data
export type ProjectStatus =
  | "completed"
  | "in-progress"
  | "planned";
export interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  projectUrl?: string;
  githubUrl?: string;
  status: ProjectStatus;
}

import type { Experience, Profile, Project } from "../types";

export const profile: Profile = {
  name: "Samin Yasar Chowdhury",
  role: "Full Stack Software Engineer",
  bio: "I build web apps that solve real-world problems.",
  email: "sychowdhury2001@gmail.com",
  location: "Queens, NY",
  availableForWork: true, // Set to true if you are available for work, false otherwise
  resumeUrl: "/resume.pdf",
  githubUrl: "https://github.com/saminyc",
  linkedinUrl: "https://linkedin.com/in/sychowdhury",
};

export const experiences: Experience[] = [
  {
    id: 1,
    company: "Schultheis & Panettieri, LLP",
    role: "Software Engineer",
    startDate: "Jun 2025",
    endDate: "Oct 2026",
    description: [
      "Combined two audit workflows into one dashboard where auditors could select cases and track their status.",
      "Reconciled 100,000+ payroll and compliance records during a cloud migration using PostgreSQL queries to flag differences between source files and imported data.",
      "Added permission checks to the Node.js API for payroll queries and audit exports.",
    ],
    technologies: ["React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
  },
  {
    id: 2,
    company: "Kabeiri",
    role: "Software Engineer",
    startDate: "Sep 2025",
    endDate: "Dec 2025",
    description: [
      "Shipped 10+ features for vehicle detail pages across a catalog of 5,000+ vehicles and reduced reported UI defects by about 30%.",
      "Cut average page load time from 2.4 to 1.5 seconds using reusable Node.js endpoints and React Server Components.",
      "Delivered 12+ peer-reviewed pull requests with unit tests, contributing to a roughly 20% increase in vehicle page engagement.",
    ],
    technologies: ["TypeScript", "Next.js", "React", "Node.js"],
  },
  {
    id: 3,
    company: "The Difference",
    role: "Software Engineer Intern",
    startDate: "Jun 2025",
    endDate: "Aug 2025",
    description: [
      "Indexed 500+ internal documents using OpenAI embeddings and vector search, improving retrieval accuracy by about 40%.",
      "Cut average API response time from 8 seconds to under 2 seconds by caching results, tuning prompts, and refactoring the backend.",
      "Improved answer relevance by about 30% on a test set of 1,000+ question-answer pairs and shipped three features in 10 weeks with a four-person team.",
    ],
    technologies: ["JavaScript, Python", "FastAPI", "OpenAI API", "RAG", "Vector Search"],
  },
];

export const projects: Project[] = [
  {
    id: 1,
    title: "VoiceRx",
    description:
      "A voice assistant that answers medication questions aloud in under a second. It supports 100+ questions per session and uses Clerk for sign-in.",
    technologies: ["TypeScript", "Next.js", "React", "Vapi", "OpenAI API", "Clerk"],
    githubUrl: "https://github.com/saminyc/VoiceRx",
    status: "completed",
  },
  {
    id: 2,
    title: "CodeXplain",
    description:
      "An AI tool that explains GitHub repositories in plain English. It generates overviews of codebases with 100+ files in under 15 seconds.",
    technologies: ["Next.js", "TypeScript", "GitHub REST API", "GPT-4o mini"],
    githubUrl: "https://github.com/saminyc/CodeXplain",
    status: "completed",
  },
  {
    id: 3,
    title: "Crypto Data Engineering Pipeline",
    description:
      "A Python pipeline that pulls cryptocurrency data from a REST API every 15 minutes. Storing the records as partitioned Parquet files in Amazon S3 reduced the data scanned by Athena queries by about 70%.",
    technologies: ["Python", "REST APIs", "Amazon S3", "Amazon Athena", "Parquet"],
    githubUrl: "https://github.com/saminyc/crypto-data-engineering",
    status: "completed",
  },
];
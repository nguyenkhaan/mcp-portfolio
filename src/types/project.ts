export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  problem: string;
  architecture: string;
  keyDecisions: string[];
  challenges: { challenge: string; solution: string }[];
  outcome: string;
}

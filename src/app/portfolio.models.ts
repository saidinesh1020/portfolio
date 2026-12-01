export interface Profile {
  name: string;
  role: string;
  intro: string;
  location: string;
  email: string;
  resume: string;
  linkedin: string;
}

export interface Project {
  title: string;
  domain: string;
  summary: string;
  stack: string[];
}

export interface FeaturedProject extends Project {
  company: string;
  metric: string;
  outcome: string;
  contributions: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  detail: string;
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

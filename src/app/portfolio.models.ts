export interface Profile {
  name: string;
  role: string;
  intro: string;
  location: string;
  email: string;
  resume: string;
  linkedin: string;
}

export interface FeaturedProject {
  title: string;
  domain: string;
  company: string;
  metric: string;
  outcome: string;
  summary: string;
  contributions: string[];
  stack: string[];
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

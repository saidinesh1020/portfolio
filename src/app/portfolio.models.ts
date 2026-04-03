export interface Profile {
  name: string;
  role: string;
  intro: string;
  location: string;
  availability: string;
  email: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface FeaturedProject {
  title: string;
  summary: string;
  stack: string[];
  outcome: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  detail: string;
}

export interface PortfolioLink {
  label: string;
  href: string;
}

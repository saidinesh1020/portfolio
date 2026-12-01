import { Component } from '@angular/core';
import { ContactSectionComponent } from './components/contact-section/contact-section';
import { ExperienceSectionComponent } from './components/experience-section/experience-section';
import { HeroSectionComponent } from './components/hero-section/hero-section';
import { ProjectsSectionComponent } from './components/projects-section/projects-section';
import { StrengthsSectionComponent } from './components/strengths-section/strengths-section';
import { ExperienceItem, FeaturedProject, Profile, Project, SkillGroup } from './portfolio.models';

@Component({
  selector: 'app-root',
  imports: [
    HeroSectionComponent,
    ProjectsSectionComponent,
    ExperienceSectionComponent,
    StrengthsSectionComponent,
    ContactSectionComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly profile: Profile = {
    name: 'K Sai Dinesh',
    role: 'Senior Frontend Engineer',
    intro:
      'I design and lead the delivery of enterprise applications with Angular and TypeScript. My work spans payroll, energy compliance, banking, and entertainment, with a focus on frontend architecture, performance, and automated testing.',
    location: 'Bengaluru, India',
    email: 'saidinesh1020@gmail.com',
    resume: 'assets/Sai_Dinesh_Resume.pdf',
    linkedin: 'https://www.linkedin.com/in/k-sai-dinesh',
  };

  protected readonly featuredProjects: FeaturedProject[] = [
    {
      title: 'PRS Timekeeping',
      domain: 'Payroll & operations',
      company: 'Quadsend',
      metric: '60%',
      outcome: 'less payroll correction effort',
      summary:
        'An installable Angular 21 PWA for Android kiosk tablets that reconciles shop-floor time entries with ADP clock punches.',
      contributions: [
        'Led a three-person team and designed the zoneless architecture with standalone components, Signals, and RxJS.',
        'Built worker PIN sign-in and role-based access for Lead, Payroll, and Admin users. Integrated ADP and Egnyte APIs and supported spreadsheet and CSV timecard imports.',
        'Used Claude Code and Playwright to build 60+ end-to-end tests, cutting regression testing from two days to three hours.',
      ],
      stack: ['Angular 21', 'Signals', 'RxJS', 'PWA', 'Playwright'],
    },
    {
      title: 'NERC Compliance Management',
      domain: 'Energy & compliance',
      company: 'Quadsend',
      metric: '35%',
      outcome: 'smaller initial bundle',
      summary:
        'A compliance platform for power utilities covering more than 15 NERC reliability standards.',
      contributions: [
        'Led frontend architecture and built reusable components for compliance workflows. Used lazy loading and shared components to shrink the bundle, and OnPush to improve rendering efficiency.',
        'Centralized API error handling and added application-wide loading states.',
        'Reached 75% Jest test coverage and configured Dockerized CI/CD to automate lint checks, tests, and builds.',
      ],
      stack: ['Angular 18', 'OnPush', 'Jest', 'Docker', 'CI/CD'],
    },
    {
      title: 'Customer Feedback Analytics',
      domain: 'Banking & analytics',
      company: 'Maveric Systems · Citibank',
      metric: '100K+',
      outcome: 'customer ratings available for analysis',
      summary:
        'A Citibank analytics platform that replaced manual spreadsheet workflows with interactive Highcharts dashboards for customer rating trends.',
      contributions: [
        'Reduced initial load time by 40% through lazy loading and implemented client-side route guards.',
        'Maintained Jest tests and contributed from requirements through production deployment.',
      ],
      stack: ['Angular 12', 'Highcharts', 'Jest'],
    },
    {
      title: 'Entertainment Operations',
      domain: 'Venue operations',
      company: 'Semnox Solutions',
      metric: '100+',
      outcome: 'venues supported',
      summary:
        'A responsive enterprise application for amusement parks, theme parks, and food courts.',
      contributions: [
        'Migrated Angular 6 to Angular 8, resolving breaking changes and updating dependencies.',
        'Built reusable components, directives, and services to reduce duplication across modules, and resolved performance and functionality issues.',
      ],
      stack: ['Angular 6–8', 'Responsive UI', 'Component architecture'],
    },
  ];

  protected readonly additionalProjects: Project[] = [
    {
      title: 'Enterprise Operations Dashboard',
      domain: 'Operations & reporting',
      summary:
        'An Angular dashboard for exploring large operational datasets with advanced filters, real-time charts, and report exports.',
      stack: ['Angular', 'RxJS', 'Chart.js'],
    },
    {
      title: 'Dynamic Form Engine',
      domain: 'Form architecture',
      summary:
        'A form engine that uses JSON configuration to render reusable fields, apply validation, and handle conditional logic.',
      stack: ['Angular', 'TypeScript', 'RxJS'],
    },
    {
      title: 'Appointment Management System',
      domain: 'Scheduling',
      summary:
        'A responsive web app for booking and managing appointments, with calendar integration and booking forms.',
      stack: ['Angular', 'REST APIs', 'SCSS'],
    },
    {
      title: 'Pipeline & Device Monitoring',
      domain: 'Industrial monitoring',
      summary:
        'Real-time visibility into pipelines and connected devices as part of an enterprise compliance and monitoring application.',
      stack: ['Angular', 'RxJS', 'REST APIs'],
    },
  ];

  protected readonly experience: ExperienceItem[] = [
    {
      period: 'Aug 2023 – Present',
      role: 'Senior Frontend Engineer',
      company: 'Quadsend (formerly Clarity Authentication Systems)',
      detail:
        'Lead frontend delivery for payroll and utility compliance products. Set coding and pull request review standards, lead sprint planning, and coordinate client demos, UI/UX reviews, QA, UAT, and production releases.',
    },
    {
      period: 'Sep 2020 – Aug 2023',
      role: 'Angular Developer',
      company: 'Maveric Systems Limited',
      detail:
        'Delivered customer feedback analytics for Citibank and mentored junior developers through code reviews and pair programming so they could deliver features independently.',
    },
    {
      period: 'Dec 2018 – Aug 2020',
      role: 'Angular Developer',
      company: 'Semnox Solutions Private Limited',
      detail:
        'Built and maintained Angular applications for entertainment venues, modernized the framework version, and improved maintainability across shared modules.',
    },
  ];

  protected readonly skillGroups: SkillGroup[] = [
    {
      title: 'Frontend & Angular',
      skills: [
        'Angular 6–21',
        'TypeScript',
        'JavaScript (ES6+)',
        'HTML5',
        'CSS3',
        'SCSS',
        'Signals',
        'RxJS',
        'Standalone components',
        'Angular control flow',
        'Zoneless Angular',
      ],
    },
    {
      title: 'Architecture & performance',
      skills: [
        'Component architecture',
        'State management',
        'REST APIs',
        'Role-based access control',
        'Lazy loading',
        'OnPush',
        'Bundle optimization',
        'Core Web Vitals',
      ],
    },
    {
      title: 'Testing & delivery',
      skills: [
        'Jest',
        'Playwright',
        'Unit testing',
        'End-to-end testing',
        'Git',
        'Docker',
        'CI/CD',
        'Claude Code',
        'Agentic workflows',
      ],
    },
    {
      title: 'UI, mobile & data',
      skills: ['Angular Material', 'Bootstrap', 'Ionic', 'Highcharts', 'Progressive web apps'],
    },
  ];
}

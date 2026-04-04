import { Component } from '@angular/core';
import { ContactSectionComponent } from './components/contact-section/contact-section';
import { ExperienceSectionComponent } from './components/experience-section/experience-section';
import { HeroSectionComponent } from './components/hero-section/hero-section';
import { ProjectsSectionComponent } from './components/projects-section/projects-section';
import { StrengthsSectionComponent } from './components/strengths-section/strengths-section';
import {
  ExperienceItem,
  FeaturedProject,
  PortfolioLink,
  Profile,
  Stat,
} from './portfolio.models';

@Component({
  selector: 'app-root',
  imports: [
    HeroSectionComponent,
    ProjectsSectionComponent,
    StrengthsSectionComponent,
    ExperienceSectionComponent,
    ContactSectionComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly profile: Profile = {
    name: 'K Sai Dinesh',
    role: 'Angular Frontend Developer | Scalable Enterprise Applications',
    intro: 'I design and develop high-performance Angular applications, specializing in dashboards, dynamic forms, and enterprise-grade user interfaces. I focus on clean architecture, seamless user experience, and scalable solutions that solve real business problems.',
    location: 'Bengaluru, India',
    availability: 'Open to freelance projects and full-time opportunities.',
    email: 'saidinesh1020@gmail.com'
  };

  protected readonly stats: Stat[] = [
    { value: '7+', label: 'Years of experience' },
    { value: '10+', label: 'Projects delivered' },
    { value: '100%', label: 'Built with Care' }
  ];

  protected readonly skills = [
    'Angular',
    'TypeScript',
    'RxJS',
    'NgRx',
    'SCSS',
    'Responsive UI',
    'UI/UX Design',
    'REST API Integration',
    'Performance Optimization'
  ];

  protected readonly featuredProjects: FeaturedProject[] = [
    {
      title: 'Enterprise Operations Dashboard',
      summary:
        'A scalable Angular dashboard for managing large datasets with advanced filtering, real-time insights, and export capabilities.',
      stack: ['Angular', 'TypeScript', 'RxJS', 'Chart.js', 'SCSS'],
      outcome: 'Improved data analysis & reporting efficiency'
    },
    {
      title: 'Dynamic Form Engine',
      summary:
        'A configurable form system that generates dynamic forms using JSON, supporting validation, conditional logic, and reusable components.',
      stack: ['Angular', 'TypeScript', 'RxJS'],
      outcome: 'Reduced form development time significantly'
    },
    {
      title: 'Appointment Management System',
      summary:
        'A responsive web application for booking and managing appointments with calendar integration and seamless form handling.',
      stack: ['Angular', 'TypeScript', 'REST API', 'SCSS'],
      outcome: 'Simplified appointment scheduling workflow'
    },
    {
      title: 'Entertainment Operations Management System',
      summary:
        'A responsive enterprise web application designed to manage operations across amusement parks, theme parks, and food courts, with a focus on performance and modular architecture.',
      stack: ['Angular', 'TypeScript', 'RxJS', 'SCSS'],
      outcome: 'Enhanced operational efficiency & system performance'
    },
    {
      title: 'Compliance & Pipeline Monitoring System',
      summary:
        'A large-scale enterprise web application for NERC compliance management and real-time pipeline/device monitoring, focused on security, performance, and reliability.',
      stack: ['Angular', 'TypeScript', 'RxJS', 'REST API', 'SCSS'],
      outcome: 'Improved compliance tracking and real-time system monitoring'
    }
  ];

  protected readonly strengths = [
    'Designing clean, modern, and intuitive interfaces',
    'Turning ideas into scalable, production-ready applications',
    'Improving performance, responsiveness, and user experience',
    'Collaborating effectively with product, design, and engineering teams',
    'Writing clean, maintainable, and reusable code',
    'Building modular and component-driven architectures',
    'Quickly understanding requirements and translating them into solutions',
    'Ensuring consistency across UI, design systems, and interactions'
  ];

  protected readonly experience: ExperienceItem[] = [
    {
      period: 'Aug 2023 - Present',
      role: 'Senior Frontend Developer',
      company: 'Clarity Authentication Systems',
      detail:
        'Leading frontend development of enterprise Angular applications, including NERC compliance and real-time pipeline monitoring systems. Focused on scalable architecture, role-based access control, performance optimization, and reusable component design.'
    },
    {
      period: 'Sep 2020 - Aug 2023',
      role: 'Angular Developer',
      company: 'Maveric Systems Limited',
      detail:
        'Developed enterprise feedback and analytics platforms with interactive dashboards and charts. Contributed across the full SDLC, implemented lazy loading and route guards, and improved application performance and user experience.'
    },
    {
      period: 'Dec 2018 - Aug 2020',
      role: 'Angular Developer',
      company: 'Semnox Solutions Private Limited',
      detail:
        'Built and maintained enterprise applications for the entertainment industry, including amusement parks and food courts. Developed reusable components, enhanced modularity, and improved application performance and stability.'
    }
  ];

  protected readonly links: PortfolioLink[] = [
    { label: 'Email', href: 'mailto:saidinesh1020@gmail.com' },
    // { label: 'GitHub', href: 'https://github.com/saidinesh1020' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/k-sai-dinesh' },
    { label: 'Resume', href: 'assets/Sai_Dinesh_Resume.pdf' }
  ];
}

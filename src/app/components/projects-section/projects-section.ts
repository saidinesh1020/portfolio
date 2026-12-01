import { Component, input } from '@angular/core';
import { FeaturedProject, Project } from '../../portfolio.models';

@Component({
  selector: 'app-projects-section',
  imports: [],
  templateUrl: './projects-section.html',
  styleUrl: './projects-section.scss',
})
export class ProjectsSectionComponent {
  readonly projects = input.required<FeaturedProject[]>();
  readonly additionalProjects = input.required<Project[]>();
}

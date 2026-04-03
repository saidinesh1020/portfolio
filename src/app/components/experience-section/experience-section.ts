import { Component, input } from '@angular/core';
import { ExperienceItem } from '../../portfolio.models';

@Component({
  selector: 'app-experience-section',
  imports: [],
  templateUrl: './experience-section.html',
  styleUrl: './experience-section.scss',
})
export class ExperienceSectionComponent {
  readonly experience = input.required<ExperienceItem[]>();
}

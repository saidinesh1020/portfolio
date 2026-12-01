import { Component, input } from '@angular/core';
import { SkillGroup } from '../../portfolio.models';

@Component({
  selector: 'app-strengths-section',
  templateUrl: './strengths-section.html',
  styleUrl: './strengths-section.scss',
})
export class StrengthsSectionComponent {
  readonly groups = input.required<SkillGroup[]>();
}

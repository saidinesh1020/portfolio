import { Component, input } from '@angular/core';

@Component({
  selector: 'app-strengths-section',
  imports: [],
  templateUrl: './strengths-section.html',
  styleUrl: './strengths-section.scss',
})
export class StrengthsSectionComponent {
  readonly strengths = input.required<string[]>();
}

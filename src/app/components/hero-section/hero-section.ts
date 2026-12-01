import { Component, input } from '@angular/core';
import { Profile } from '../../portfolio.models';

@Component({
  selector: 'app-hero-section',
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.scss',
})
export class HeroSectionComponent {
  readonly profile = input.required<Profile>();
}

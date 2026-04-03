import { DOCUMENT } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { Profile, Stat } from '../../portfolio.models';

@Component({
  selector: 'app-hero-section',
  imports: [],
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.scss',
})
export class HeroSectionComponent {
  private readonly document = inject(DOCUMENT);

  readonly profile = input.required<Profile>();
  readonly stats = input.required<Stat[]>();
  readonly skills = input.required<string[]>();

  protected scrollToProjects(): void {
    this.document.getElementById('projects')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }
}

import { Component, input } from '@angular/core';
import { Profile } from '../../portfolio.models';

@Component({
  selector: 'app-contact-section',
  templateUrl: './contact-section.html',
  styleUrl: './contact-section.scss',
})
export class ContactSectionComponent {
  readonly profile = input.required<Profile>();
}

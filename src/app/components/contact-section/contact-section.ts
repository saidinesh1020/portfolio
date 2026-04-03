import { Component, input } from '@angular/core';
import { PortfolioLink } from '../../portfolio.models';

@Component({
  selector: 'app-contact-section',
  imports: [],
  templateUrl: './contact-section.html',
  styleUrl: './contact-section.scss',
})
export class ContactSectionComponent {
  readonly links = input.required<PortfolioLink[]>();
}

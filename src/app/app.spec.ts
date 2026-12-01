import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the engineering overview and both sets of projects', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent).toContain('K Sai Dinesh');
    expect(compiled.querySelector('#impact-heading')?.textContent).toBe('Engineering at a glance');
    expect(compiled.querySelector('#top')?.textContent).not.toContain('PRS Timekeeping');
    expect(compiled.querySelector('#projects .project-grid')?.textContent).toContain(
      'PRS Timekeeping',
    );
    expect(compiled.querySelector('.additional-work')?.textContent).toContain(
      'Dynamic Form Engine',
    );
    expect(compiled.querySelector('#experience')?.textContent).toContain('Quadsend');
  });

  it('should offer the résumé in the hero and contact section and open LinkedIn in a new tab', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    for (const section of ['#top', '#contact']) {
      expect(compiled.querySelector(`${section} a[download]`)?.getAttribute('href')).toBe(
        'assets/Sai_Dinesh_Resume.pdf',
      );
    }

    const linkedin = compiled.querySelector<HTMLAnchorElement>('#contact a[target="_blank"]');
    expect(linkedin?.href).toBe('https://www.linkedin.com/in/k-sai-dinesh');
    expect(linkedin?.relList.contains('noopener')).toBe(true);
  });
});

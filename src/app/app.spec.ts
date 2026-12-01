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

  it('should render the current portfolio and link to the résumé', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent).toContain('K Sai Dinesh');
    expect(compiled.querySelector('#projects')?.textContent).toContain('PRS Timekeeping');
    expect(compiled.querySelector('#experience')?.textContent).toContain('Quadsend');
    expect(compiled.querySelector('a[download]')?.getAttribute('href')).toBe(
      'assets/Sai_Dinesh_Resume.pdf',
    );
  });
});

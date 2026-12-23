import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Encabezado común de sección: título `h2` con id para `aria-labelledby` y una introducción opcional. */
@Component({
  selector: 'app-section-heading',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h2 [id]="headingId()">{{ title() }}</h2>
    @if (intro()) {
      <p>{{ intro() }}</p>
    }
  `,
  styles: `
    :host { display: block; margin-block-end: clamp(2rem, 4.5vw, 3.5rem); }
    h2 { margin: 0; max-width: 20ch; font-size: var(--text-3xl); letter-spacing: -0.028em; }
    p { margin: var(--space-3) 0 0; max-width: 50ch; font-size: var(--text-lg); color: var(--muted); }
  `,
})
export class SectionHeading {
  readonly title = input.required<string>();
  readonly headingId = input.required<string>();
  readonly intro = input<string>();
}

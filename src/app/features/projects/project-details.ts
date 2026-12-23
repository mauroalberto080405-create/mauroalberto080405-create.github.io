import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Project } from '../../core/models/portfolio';

/** Detalle técnico desplegable. Usa `<details>`: funciona con teclado y sin JavaScript propio. */
@Component({
  selector: 'app-project-details',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <details>
      <summary>
        Qué hice y con qué<span class="visually-hidden"> en {{ project().name }}</span>
      </summary>
      <div class="body">
        <h4>Mi aporte</h4>
        <ul>
          @for (item of project().contribution; track item) {
            <li>{{ item }}</li>
          }
        </ul>
        <h4>Qué incluye</h4>
        <ul>
          @for (item of project().features; track item) {
            <li>{{ item }}</li>
          }
        </ul>
        <h4>Tecnologías</h4>
        <p>{{ project().tech.join(', ') }}</p>
      </div>
    </details>
  `,
  styles: `
    summary {
      display: inline-flex;
      align-items: center;
      gap: var(--space-2);
      min-height: 2.75rem;
      font-weight: 600;
      cursor: pointer;
      list-style: none;
    }
    summary::-webkit-details-marker { display: none; }
    summary::before { content: '+'; width: 0.8em; font-weight: 500; font-size: 1.25em; line-height: 1; }
    details[open] summary::before { content: '−'; }
    .body { max-width: 68ch; padding-block: var(--space-2) var(--space-4); }
    h4 { margin: var(--space-4) 0 var(--space-1); font-size: var(--text-base); }
    h4:first-child { margin-block-start: 0; }
    p, ul { margin: 0; color: var(--muted); }
    ul { padding-inline-start: 1.1rem; }
    li + li { margin-block-start: var(--space-1); }
  `,
})
export class ProjectDetails {
  readonly project = input.required<Project>();
}

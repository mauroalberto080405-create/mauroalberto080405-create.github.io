import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Project } from '../../core/models/portfolio';
import { PeriodPipe } from '../../shared/formatting/partial-date.pipe';
import { ProjectDetails } from './project-details';
import { PROJECT_CATEGORY, PROJECT_STATUS } from './project-labels';

/** Proyecto en formato compacto, con miniatura si tiene capturas. */
@Component({
  selector: 'app-project-row',
  imports: [PeriodPipe, ProjectDetails],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="row" [attr.aria-labelledby]="titleId()" [style.--tone]="project().tone">
      <div class="row__title">
        <h3 [id]="titleId()">{{ project().name }}</h3>
        <p class="muted">{{ category() }}. {{ status() }}, <time>{{ project().period | period }}</time>.</p>
      </div>
      <div class="row__text">
        <p class="row__summary">{{ project().summary }}</p>
        @if (project().note) {
          <p class="muted">{{ project().note }}</p>
        }
        @if (project().links.length) {
          <ul class="row__links">
            @for (link of project().links; track link.url) {
              <li>
                <a [href]="link.url" target="_blank" rel="noopener noreferrer">
                  {{ link.label }}<span class="visually-hidden"> de {{ project().name }} (abre en otra pestaña)</span>
                </a>
              </li>
            }
          </ul>
        }
        <app-project-details [project]="project()" />
      </div>
      @for (shot of project().screenshots.slice(0, 1); track shot.src) {
        <div class="row__thumb">
          <img loading="lazy" decoding="async" [src]="shot.src" [width]="shot.width" [height]="shot.height" [alt]="shot.alt" />
        </div>
      }
    </article>
  `,
  styles: `
    .row { display: grid; gap: var(--space-3) var(--space-6); padding-block: var(--space-6); border-block-start: 1px solid var(--border); }
    h3 { margin: 0; font-size: var(--text-xl); }
    .muted { margin: var(--space-1) 0 0; color: var(--muted); max-width: 60ch; }
    .row__summary { margin: 0; font-size: var(--text-lg); max-width: 46ch; }
    .row__links { list-style: none; display: flex; flex-wrap: wrap; gap: 0 var(--space-5); margin: var(--space-2) 0 0; padding: 0; }
    .row__links a { display: inline-block; padding-block: var(--space-2); font-weight: 600; }
    .row__thumb {
      overflow: hidden;
      padding: 1rem 1rem 0;
      border-radius: var(--radius-md);
      background: color-mix(in oklab, var(--tone, var(--muted)) var(--tint), var(--surface));
    }
    .row__thumb img { display: block; width: 100%; height: auto; border-radius: var(--radius-sm) var(--radius-sm) 0 0; }
    @media (max-width: 47.99rem) { .row__thumb { order: -1; } }
    @media (min-width: 48rem) {
      .row { grid-template-columns: minmax(0, 1fr) 16rem; align-items: start; }
      .row__title, .row__text { grid-column: 1; }
      .row__thumb { grid-area: 1 / 2 / 3 / 3; }
    }
    @media (min-width: 64rem) {
      .row { grid-template-columns: 13rem minmax(0, 1fr) 20rem; }
      .row__text { grid-column: 2; }
      .row__thumb { grid-area: 1 / 3; }
    }
  `,
})
export class ProjectRow {
  readonly project = input.required<Project>();

  protected readonly status = computed(() => PROJECT_STATUS[this.project().status]);
  protected readonly category = computed(() => PROJECT_CATEGORY[this.project().category]);
  protected readonly titleId = computed(() => `proyecto-${this.project().id}`);
}

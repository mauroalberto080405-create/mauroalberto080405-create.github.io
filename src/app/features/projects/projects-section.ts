import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Project } from '../../core/models/portfolio';
import { SectionHeading } from '../../shared/ui/section-heading';
import { ProjectCase } from './project-case';
import { ProjectRow } from './project-row';

/** Reparte los proyectos: los destacados como caso grande y el resto en formato compacto. */
@Component({
  selector: 'app-projects-section',
  imports: [SectionHeading, ProjectCase, ProjectRow],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" id="proyectos" aria-labelledby="proyectos-titulo">
      <div class="container">
        <app-section-heading title="Proyectos destacados" headingId="proyectos-titulo" />
        <div class="cases">
          @for (project of featured(); track project.id) {
            <app-project-case [project]="project" />
          }
        </div>
      </div>
    </section>

    @if (others().length) {
      <section class="section section--alt" id="mas-proyectos" aria-labelledby="mas-proyectos-titulo">
        <div class="container">
          <app-section-heading title="Más proyectos" headingId="mas-proyectos-titulo" />
          @for (project of others(); track project.id) {
            <app-project-row [project]="project" />
          }
        </div>
      </section>
    }
  `,
  styles: `
    .cases { display: grid; gap: var(--space-8); }
  `,
})
export class ProjectsSection {
  readonly projects = input.required<readonly Project[]>();

  protected readonly featured = computed(() => this.projects().filter((p) => p.featured));
  protected readonly others = computed(() => this.projects().filter((p) => !p.featured));
}

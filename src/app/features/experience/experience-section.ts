import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Achievement, Experience } from '../../core/models/portfolio';
import { PartialDatePipe, PeriodPipe } from '../../shared/formatting/partial-date.pipe';
import { SectionHeading } from '../../shared/ui/section-heading';

@Component({
  selector: 'app-experience-section',
  imports: [SectionHeading, PeriodPipe, PartialDatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" id="experiencia" aria-labelledby="experiencia-titulo">
      <div class="container">
        <app-section-heading title="Experiencia" headingId="experiencia-titulo" />
        <ol class="entries">
          @for (item of experience(); track item.role + item.organization) {
            <li>
              <p class="when"><time>{{ item.period | period }}</time></p>
              <div>
                <h3>{{ item.role }}</h3>
                <p class="where">{{ item.organization }}</p>
                <p>{{ item.detail }}</p>
                @if (item.projectId) {
                  <p><a [href]="'#proyecto-' + item.projectId">Ver qué construí</a></p>
                }
              </div>
            </li>
          }
          @for (item of achievements(); track item.title) {
            <li>
              <p class="when"><time>{{ item.date | partialDate }}</time></p>
              <div>
                <h3>{{ item.title }}</h3>
                <p class="where">{{ item.issuer }}</p>
                <p>{{ item.detail }}</p>
              </div>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
})
export class ExperienceSection {
  readonly experience = input.required<readonly Experience[]>();
  readonly achievements = input.required<readonly Achievement[]>();
}

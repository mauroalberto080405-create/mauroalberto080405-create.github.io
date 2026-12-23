import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Education } from '../../core/models/portfolio';
import { PeriodPipe } from '../../shared/formatting/partial-date.pipe';
import { SectionHeading } from '../../shared/ui/section-heading';

@Component({
  selector: 'app-education-section',
  imports: [SectionHeading, PeriodPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" id="formacion" aria-labelledby="formacion-titulo">
      <div class="container">
        <app-section-heading title="Formación" headingId="formacion-titulo" />
        <ol class="entries">
          @for (item of education(); track item.program) {
            <li>
              <p class="when"><time>{{ item.period | period }}</time></p>
              <div>
                <h3>{{ item.program }}</h3>
                <p class="where">{{ item.institution }}</p>
                @for (detail of item.details; track detail) {
                  <p>{{ detail }}</p>
                }
              </div>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
})
export class EducationSection {
  readonly education = input.required<readonly Education[]>();
}

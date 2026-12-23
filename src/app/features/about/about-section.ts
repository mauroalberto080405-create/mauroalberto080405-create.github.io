import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Language, Profile } from '../../core/models/portfolio';
import { SectionHeading } from '../../shared/ui/section-heading';

@Component({
  selector: 'app-about-section',
  imports: [SectionHeading],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section section--alt" id="sobre-mi" aria-labelledby="sobre-mi-titulo">
      <div class="container layout">
        <div>
          <app-section-heading title="Sobre mí" headingId="sobre-mi-titulo" />
          @for (paragraph of profile().summary; track $index) {
            <p class="prose">{{ paragraph }}</p>
          }
        </div>
        <div>
          <h3>Idiomas</h3>
          <dl>
            @for (language of languages(); track language.name) {
              <dt>{{ language.name }}</dt>
              <dd>{{ language.level }}</dd>
            }
          </dl>
        </div>
      </div>
    </section>
  `,
  styles: `
    .layout { display: grid; gap: var(--space-6) var(--space-8); }
    .prose { margin: 0 0 var(--space-4); max-width: 60ch; font-size: var(--text-lg); }
    h3 { margin: 0 0 var(--space-4); font-size: var(--text-xl); }
    dl { margin: 0; }
    dt { font-weight: 600; }
    dd { margin: 0 0 var(--space-3); color: var(--muted); }
    @media (min-width: 60rem) { .layout { grid-template-columns: minmax(0, 1fr) 20rem; } }
  `,
})
export class AboutSection {
  readonly profile = input.required<Profile>();
  readonly languages = input.required<readonly Language[]>();
}

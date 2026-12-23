import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Certification } from '../../core/models/portfolio';
import { PartialDatePipe } from '../../shared/formatting/partial-date.pipe';
import { SectionHeading } from '../../shared/ui/section-heading';

@Component({
  selector: 'app-certifications-section',
  imports: [SectionHeading, PartialDatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" id="certificaciones" aria-labelledby="certificaciones-titulo">
      <div class="container">
        <app-section-heading title="Certificaciones y cursos" headingId="certificaciones-titulo" />
        <ul class="list">
          @for (cert of sorted(); track cert.name) {
            <li>
              <span class="name">{{ cert.name }}</span>
              <span class="muted">
                {{ cert.issuer }}@if (cert.hours) {, {{ cert.hours }} horas}. <time>{{ cert.date | partialDate }}</time>.
                @if (cert.verifyUrl) {
                  <a [href]="cert.verifyUrl" target="_blank" rel="noopener noreferrer">
                    Verificar<span class="visually-hidden"> {{ cert.name }} (abre en otra pestaña)</span>
                  </a>
                }
              </span>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    .list { list-style: none; display: grid; gap: var(--space-5) var(--space-6); margin: 0; padding: 0; }
    .name { display: block; font-weight: 600; }
    .muted { color: var(--muted); }
    @media (min-width: 40rem) { .list { grid-template-columns: 1fr 1fr; } }
    @media (min-width: 64rem) { .list { grid-template-columns: repeat(3, 1fr); } }
  `,
})
export class CertificationsSection {
  readonly certifications = input.required<readonly Certification[]>();

  /** Primero las principales; dentro de cada grupo, de la más reciente a la más antigua. */
  protected readonly sorted = computed(() =>
    [...this.certifications()].sort(
      (a, b) =>
        Number(a.relevance === 'complementaria') - Number(b.relevance === 'complementaria') ||
        b.date.localeCompare(a.date),
    ),
  );
}

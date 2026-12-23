import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Project, SkillEvidenceKind, SkillGroup } from '../../core/models/portfolio';
import { SectionHeading } from '../../shared/ui/section-heading';

/** En lugar de porcentajes, cada habilidad declara de dónde proviene. */
const EVIDENCE_LABEL: Record<SkillEvidenceKind, string> = {
  practicas: 'En mis prácticas',
  'proyecto-propio': 'En un proyecto propio',
  academica: 'En la universidad',
  'en-formacion': 'Lo estoy aprendiendo',
};

@Component({
  selector: 'app-skills-section',
  imports: [SectionHeading],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section section--alt" id="habilidades" aria-labelledby="habilidades-titulo">
      <div class="container">
        <app-section-heading
          title="Qué sé usar y dónde lo usé"
          headingId="habilidades-titulo"
          intro="Cada habilidad lleva al proyecto donde puedes comprobarla."
        />
        @for (group of groups(); track group.name) {
          <div class="group">
            <h3>{{ group.name }}</h3>
            <ul>
              @for (skill of group.skills; track skill.name) {
                <li>
                  <span class="name">{{ skill.name }}</span>
                  <span class="muted">
                    {{ label[skill.evidence] }}@if (names().get(skill.projectId ?? ''); as name) {, <a [href]="'#proyecto-' + skill.projectId">{{ name }}</a>}.
                    @if (skill.detail) {
                      {{ skill.detail }}.
                    }
                  </span>
                </li>
              }
            </ul>
          </div>
        }
      </div>
    </section>
  `,
  styleUrl: './skills-section.css',
})
export class SkillsSection {
  readonly groups = input.required<readonly SkillGroup[]>();
  readonly projects = input.required<readonly Project[]>();

  protected readonly label = EVIDENCE_LABEL;
  protected readonly names = computed(() => new Map(this.projects().map((p) => [p.id, p.name])));
}

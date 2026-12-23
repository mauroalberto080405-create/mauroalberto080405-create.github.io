import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Profile } from '../../core/models/portfolio';

/** Contacto sin formulario: un `mailto:` real en lugar de un formulario que no envía nada. */
@Component({
  selector: 'app-contact-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" id="contacto" aria-labelledby="contacto-titulo">
      <div class="container">
        <h2 id="contacto-titulo">¿Tienes una vacante junior o de prácticas? Escríbeme.</h2>
        <a class="mail" [href]="'mailto:' + profile().email">{{ profile().email }}</a>
        <div class="actions">
          <a class="button button--primary" [href]="profile().cv.url" [attr.download]="profile().cv.fileName">Descargar CV</a>
          @for (link of profile().links; track link.url) {
            <a class="button" [href]="link.url" target="_blank" rel="noopener noreferrer">
              {{ link.label }}<span class="visually-hidden"> (abre en otra pestaña)</span>
            </a>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    h2 { margin: 0; max-width: 22ch; font-size: var(--text-3xl); letter-spacing: -0.028em; }
    .mail { display: inline-block; margin-block: var(--space-5); font-size: var(--text-xl); overflow-wrap: anywhere; }
    .actions { display: flex; flex-wrap: wrap; gap: var(--space-3); }
  `,
})
export class ContactSection {
  readonly profile = input.required<Profile>();
}

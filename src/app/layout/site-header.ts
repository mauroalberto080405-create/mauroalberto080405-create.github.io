import { ChangeDetectionStrategy, Component } from '@angular/core';

const SECTIONS = [
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'contacto', label: 'Contacto' },
] as const;

/** Cabecera con enlaces ancla. Fija en escritorio; en móvil se queda arriba para no quitar pantalla. */
@Component({
  selector: 'app-site-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="skip-link" href="#contenido">Saltar al contenido</a>
    <header class="header">
      <div class="container header__inner">
        <a class="brand" href="#inicio">Mauro Contreras<span class="visually-hidden">, ir al inicio</span></a>
        <nav aria-label="Secciones">
          <ul>
            @for (section of sections; track section.id) {
              <li><a [href]="'#' + section.id">{{ section.label }}</a></li>
            }
          </ul>
        </nav>
      </div>
    </header>
  `,
  styles: `
    :host { display: contents; }
    .skip-link {
      position: absolute;
      left: var(--space-3);
      top: -5rem;
      z-index: 100;
      padding: var(--space-3) var(--space-4);
      background: var(--text);
      color: var(--bg);
      border-radius: var(--radius-sm);
    }
    .skip-link:focus { top: var(--space-3); }

    .header { background: var(--bg); }
    .header__inner { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0 var(--space-6); padding-block: var(--space-3); }
    .brand { font-weight: 700; padding-block: var(--space-2); text-decoration: none; }
    ul { list-style: none; display: flex; flex-wrap: wrap; gap: 0 clamp(0.75rem, 2.4vw, 2rem); margin: 0; padding: 0; }
    nav a { display: block; padding-block: 0.6rem; color: var(--muted); font-size: clamp(0.9375rem, 2.5vw, 1rem); text-decoration: none; }
    @media (max-width: 29.99rem) {
      nav { width: 100%; }
      ul { flex-wrap: nowrap; justify-content: space-between; gap: 0.5rem; }
      nav a { font-size: clamp(0.875rem, 4vw, 0.9375rem); }
    }
    @media (hover: hover) { nav a:hover { color: var(--text); } }
    @media (min-width: 48rem) { .header { position: sticky; top: 0; z-index: 50; } }
  `,
})
export class SiteHeader {
  protected readonly sections = SECTIONS;
}

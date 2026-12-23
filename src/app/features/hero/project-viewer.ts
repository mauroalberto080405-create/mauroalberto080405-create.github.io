import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { Project } from '../../core/models/portfolio';

/**
 * Visor de la portada: una lista de proyectos y la captura del elegido.
 * Sigue el patrón de pestañas accesibles (flechas, Inicio y Fin cambian de proyecto).
 */
@Component({
  selector: 'app-project-viewer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './project-viewer.html',
  styleUrl: './project-viewer.css',
})
export class ProjectViewer {
  readonly projects = input.required<readonly Project[]>();

  /** Solo se pueden mostrar los proyectos que tienen capturas. */
  protected readonly items = computed(() => this.projects().filter((p) => p.screenshots.length > 0));
  protected readonly index = signal(0);
  protected readonly selected = computed(() => this.items().at(this.index()));

  protected onKeydown(event: KeyboardEvent): void {
    const last = this.items().length - 1;
    const next = {
      ArrowDown: this.index() === last ? 0 : this.index() + 1,
      ArrowRight: this.index() === last ? 0 : this.index() + 1,
      ArrowUp: this.index() === 0 ? last : this.index() - 1,
      ArrowLeft: this.index() === 0 ? last : this.index() - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;

    event.preventDefault();
    this.index.set(next);
    const tabs = (event.currentTarget as HTMLElement).querySelectorAll<HTMLElement>('[role="tab"]');
    tabs[next]?.focus();
  }
}

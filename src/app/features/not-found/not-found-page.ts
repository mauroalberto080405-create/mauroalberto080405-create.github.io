import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section">
      <div class="container">
        <h1>Esta página no existe</h1>
        <p>Puede que el enlace esté incompleto. Todo el portafolio está en la página principal.</p>
        <a class="button button--primary" routerLink="/">Volver al inicio</a>
      </div>
    </section>
  `,
  styles: `
    h1 { margin: 0; font-size: var(--text-3xl); letter-spacing: -0.028em; }
  `,
})
export class NotFoundPage {}

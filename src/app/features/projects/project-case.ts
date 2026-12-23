import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Project } from '../../core/models/portfolio';
import { PeriodPipe } from '../../shared/formatting/partial-date.pipe';
import { ProjectDetails } from './project-details';
import { PROJECT_CATEGORY, PROJECT_STATUS } from './project-labels';

/** Proyecto destacado: capturas grandes, problema y enlaces. Solo presenta lo que recibe. */
@Component({
  selector: 'app-project-case',
  imports: [PeriodPipe, ProjectDetails],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './project-case.html',
  styleUrl: './project-case.css',
})
export class ProjectCase {
  readonly project = input.required<Project>();

  protected readonly status = computed(() => PROJECT_STATUS[this.project().status]);
  protected readonly category = computed(() => PROJECT_CATEGORY[this.project().category]);
  /** La portada ya se vio en el visor: aquí van las demás capturas, si las hay. */
  protected readonly gallery = computed(() => {
    const shots = this.project().screenshots;
    return shots.length > 1 ? shots.slice(1) : shots;
  });
  protected readonly titleId = computed(() => `proyecto-${this.project().id}`);
}

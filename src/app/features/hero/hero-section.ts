import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Profile, Project } from '../../core/models/portfolio';
import { ProjectViewer } from './project-viewer';

@Component({
  selector: 'app-hero-section',
  imports: [ProjectViewer],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.css',
})
export class HeroSection {
  readonly profile = input.required<Profile>();
  readonly projects = input.required<readonly Project[]>();
}

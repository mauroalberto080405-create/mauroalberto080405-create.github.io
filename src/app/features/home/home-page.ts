import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PortfolioContentSource } from '../../core/content/portfolio-content-source';
import { AboutSection } from '../about/about-section';
import { CertificationsSection } from '../certifications/certifications-section';
import { ContactSection } from '../contact/contact-section';
import { EducationSection } from '../education/education-section';
import { ExperienceSection } from '../experience/experience-section';
import { HeroSection } from '../hero/hero-section';
import { ProjectsSection } from '../projects/projects-section';
import { SkillsSection } from '../skills/skills-section';

/**
 * Única pieza que pide el contenido. Depende del contrato `PortfolioContentSource`,
 * no del archivo de datos, y reparte cada parte a una sección de presentación.
 */
@Component({
  selector: 'app-home-page',
  imports: [
    HeroSection,
    ProjectsSection,
    ExperienceSection,
    SkillsSection,
    EducationSection,
    CertificationsSection,
    AboutSection,
    ContactSection,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-hero-section [profile]="content.profile" [projects]="content.projects" />
    <app-projects-section [projects]="content.projects" />
    <app-experience-section [experience]="content.experience" [achievements]="content.achievements" />
    <app-skills-section [groups]="content.skillGroups" [projects]="content.projects" />
    <app-education-section [education]="content.education" />
    <app-certifications-section [certifications]="content.certifications" />
    <app-about-section [profile]="content.profile" [languages]="content.languages" />
    <app-contact-section [profile]="content.profile" />
  `,
})
export class HomePage {
  protected readonly content = inject(PortfolioContentSource).getContent();
}

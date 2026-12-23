import { TestBed } from '@angular/core/testing';
import { PORTFOLIO_CONTENT } from '../../core/content/portfolio.data';
import { ProjectViewer } from './project-viewer';

function render() {
  const fixture = TestBed.createComponent(ProjectViewer);
  fixture.componentRef.setInput('projects', PORTFOLIO_CONTENT.projects);
  fixture.detectChanges();
  const el = fixture.nativeElement as HTMLElement;
  const tabs = () => [...el.querySelectorAll<HTMLElement>('[role="tab"]')];
  const selected = () => tabs().findIndex((t) => t.getAttribute('aria-selected') === 'true');
  return { fixture, el, tabs, selected };
}

describe('ProjectViewer', () => {
  it('solo ofrece proyectos con capturas', () => {
    const conCapturas = PORTFOLIO_CONTENT.projects.filter((p) => p.screenshots.length);
    expect(render().tabs().length).toBe(conCapturas.length);
  });

  it('cambia la captura al elegir otro proyecto', () => {
    const { fixture, el, tabs, selected } = render();
    const antes = el.querySelector('img')!.getAttribute('src');
    tabs()[1].click();
    fixture.detectChanges();
    expect(selected()).toBe(1);
    expect(el.querySelector('img')!.getAttribute('src')).not.toBe(antes);
  });

  it('se recorre con el teclado y da la vuelta al llegar al final', () => {
    const { fixture, tabs, selected } = render();
    const press = (key: string) => {
      tabs()[0].parentElement!.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
      fixture.detectChanges();
    };
    press('End');
    expect(selected()).toBe(tabs().length - 1);
    press('ArrowRight');
    expect(selected()).toBe(0);
  });
});

import { AfterViewInit, Component, ElementRef, OnDestroy, QueryList, ViewChildren, inject } from '@angular/core';
import { Router } from '@angular/router';
import { getSiteCopy } from '../../core/i18n/site-copy';

interface Technology {
  name: string;
  icon: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements AfterViewInit, OnDestroy {
  protected readonly copy = getSiteCopy(inject(Router).url.startsWith('/en'));
  @ViewChildren('processSection') private processSections!: QueryList<ElementRef<HTMLElement>>;
  protected readonly technologies: Technology[] = [
    { name: 'FastAPI', icon: 'fastapi' }, { name: 'React', icon: 'react' },
    { name: 'TypeScript', icon: 'typescript' }, { name: 'PostgreSQL', icon: 'postgresql' },
    { name: 'Docker', icon: 'docker' }, { name: 'Nginx', icon: 'nginx' },
    { name: 'APIs REST', icon: 'openapiinitiative' }, { name: 'Webhooks', icon: '' },
    { name: 'n8n', icon: 'n8n' }, { name: 'Python', icon: 'python' },
  ];
  private observer?: IntersectionObserver;

  ngAfterViewInit(): void {
    const section = this.processSections.first?.nativeElement;
    if (!section) return;
    if (typeof window === 'undefined') {
      section.classList.add('is-visible');
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      section.classList.add('is-visible');
      return;
    }
    section.classList.remove('is-visible');
    this.observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        section.classList.add('is-visible');
        this.observer?.disconnect();
      }
    }, { threshold: 0.18 });
    this.observer.observe(section);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}

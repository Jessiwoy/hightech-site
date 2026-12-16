import { AfterViewInit, Component, ElementRef, OnDestroy, QueryList, ViewChild, ViewChildren, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ExperienceStripComponent } from './experience-strip/experience-strip.component';
import { getSiteCopy } from '../../core/i18n/site-copy';

interface Technology {
  name: string;
  icon: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ExperienceStripComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements AfterViewInit, OnDestroy {
  private readonly isEnglishRoute = inject(Router).url.startsWith('/en');
  protected readonly copy = getSiteCopy(this.isEnglishRoute);
  protected readonly homeServices = [
    { icon: 'development', title: this.copy.homeServiceOne },
    { icon: 'modernization', title: this.copy.homeServiceTwo },
    { icon: 'integration', title: this.copy.homeServiceThree },
    { icon: 'consulting', title: this.copy.homeServiceFour },
    { icon: 'professionals', title: this.copy.homeServiceFive },
  ];
  protected readonly processSteps = [
    { icon: 'conversation', title: this.copy.stepOne, text: this.copy.stepOneText },
    { icon: 'understanding', title: this.copy.stepTwo, text: this.copy.stepTwoText },
    { icon: 'diagnosis', title: this.copy.stepThree, text: this.copy.stepThreeText },
    { icon: 'planning', title: this.copy.stepFour, text: this.copy.stepFourText },
    { icon: 'development', title: this.copy.stepFive, text: this.copy.stepFiveText },
    { icon: 'evolution', title: this.copy.stepSix, text: this.copy.stepSixText },
  ];
  protected readonly servicesHref = this.isEnglishRoute ? '/en#servicos' : '/pt/servicos';
  @ViewChild('techTrack') private techTrack?: ElementRef<HTMLElement>;
  @ViewChildren('processSection') private processSections!: QueryList<ElementRef<HTMLElement>>;
  protected readonly technologies: Technology[] = [
    { name: 'FastAPI', icon: 'fastapi' }, { name: 'React', icon: 'react' },
    { name: 'TypeScript', icon: 'typescript' }, { name: 'PostgreSQL', icon: 'postgresql' },
    { name: 'Docker', icon: 'docker' }, { name: 'Nginx', icon: 'nginx' },
    { name: 'APIs REST', icon: 'openapiinitiative' }, { name: 'Webhooks', icon: '' },
    { name: 'n8n', icon: 'n8n' }, { name: 'Python', icon: 'python' },
  ];
  private observer?: IntersectionObserver;
  private marqueeRateFrame?: number;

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
    if (this.marqueeRateFrame !== undefined) cancelAnimationFrame(this.marqueeRateFrame);
  }

  protected setMarqueeSpeed(targetRate: number): void {
    const track = this.techTrack?.nativeElement;
    if (!track || typeof window === 'undefined') return;

    const animations = track.getAnimations();
    if (animations.length === 0) return;
    if (this.marqueeRateFrame !== undefined) cancelAnimationFrame(this.marqueeRateFrame);

    const initialRates = animations.map((animation) => animation.playbackRate);
    const startedAt = performance.now();
    const transitionDuration = 450;
    const updateRate = (now: number): void => {
      const progress = Math.min((now - startedAt) / transitionDuration, 1);
      const easedProgress = progress * progress * (3 - 2 * progress);
      animations.forEach((animation, index) => {
        animation.playbackRate = initialRates[index] + (targetRate - initialRates[index]) * easedProgress;
      });

      if (progress < 1) {
        this.marqueeRateFrame = requestAnimationFrame(updateRate);
      } else {
        this.marqueeRateFrame = undefined;
      }
    };

    this.marqueeRateFrame = requestAnimationFrame(updateRate);
  }
}

import { AfterViewInit, Component, ElementRef, OnDestroy, QueryList, ViewChild, ViewChildren, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { technologyBrandIcons } from './technology-brand-icons';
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
  protected readonly isEnglishRoute = inject(ActivatedRoute).snapshot.data['english'] === true;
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
  protected readonly servicesHref = this.isEnglishRoute ? '/en/services' : '/pt/servicos';
  @ViewChild('techTrack') private techTrack?: ElementRef<HTMLElement>;
  @ViewChildren('processSection') private processSections!: QueryList<ElementRef<HTMLElement>>;
  protected readonly technologyBrandIcons = technologyBrandIcons;
  protected readonly technologies: Technology[] = [
    { name: 'React', icon: 'atom' },
    { name: 'TypeScript', icon: 'code' },
    { name: 'SQL', icon: 'database' },
    { name: 'Docker', icon: 'boxes' },
    { name: 'Nginx', icon: 'server' },
    { name: 'API REST', icon: 'network' },
    { name: 'Webhooks', icon: 'link' },
    { name: 'Python', icon: 'code' },
    { name: 'Java', icon: 'coffee' },
    { name: 'Spring', icon: 'leaf' },
    { name: 'Rust', icon: 'gear' },
    { name: 'NestJS', icon: 'layers' },
    { name: 'NextJS', icon: 'arrow' },
    { name: 'RxJS', icon: 'pulse' },
    { name: 'NgRx', icon: 'network' },
    { name: 'Angular', icon: 'shield' },
    { name: 'React Native', icon: 'phone' },
    { name: 'Ionic', icon: 'orbit' },
    { name: 'Lua', icon: 'moon' },
    { name: 'Blockchain', icon: 'boxes' },
    { name: 'Scrum', icon: 'cycle' },
    { name: 'Agile', icon: 'bolt' },
    { name: 'SOLID', icon: 'layers' },
    { name: 'DDD', icon: 'cube' },
    { name: 'KISS', icon: 'spark' },
  ];
  protected readonly technologyIcons: Record<string, string> = {
  "atom": "M12 2c-6 0-6 20 0 20s6-20 0-20ZM3 7c-3 5 15 15 18 10S6 2 3 7Zm18 0C18 2 0 12 3 17s21-5 18-10Z",
  "code": "M8 6 2 12l6 6m8-12 6 6-6 6m-3-15-2 18",
  "database": "M3 6c0-5 18-5 18 0S3 11 3 6Zm0 0v12c0 5 18 5 18 0V6M3 12c0 5 18 5 18 0",
  "boxes": "M3 12h18v6c-4 5-13 5-17 0zM5 8h4v4H5zm5 0h4v4h-4zm5 0h4v4h-4z",
  "server": "M3 3h18v7H3zm0 11h18v7H3zm3-8h2m-2 11h2",
  "network": "M9 2h6v6H9zm-7 14h6v6H2zm14 0h6v6h-6zM12 8v4H5v4m7-4h7v4",
  "link": "M10 15l-3 3a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0m2 2 3-3a4 4 0 0 1 6 6l-5 5a4 4 0 0 1-6 0m-4-3 12-4",
  "coffee": "M3 9h14v8c0 5-14 5-14 0zm14 1h2a3 3 0 0 1 0 6h-2M7 2v4m5-4v4",
  "leaf": "M3 21C1 8 9 3 21 3c0 11-6 17-16 15m-2 3L17 8",
  "gear": "M9 2h6l1 4 4 1 2 5-3 3v4l-5 3-3-3-4 1-4-4 2-4-2-4 4-4 2 1zm3 6a4 4 0 1 0 0 8 4 4 0 0 0 0-8",
  "layers": "M2 8 12 2l10 6-10 6zm0 5 10 6 10-6M2 18l10 5 10-5",
  "arrow": "M4 20 20 4M8 4h12v12",
  "pulse": "M2 12h5l3-8 4 16 3-8h5",
  "shield": "M12 2 3 6v7c0 5 5 8 9 10 4-2 9-5 9-10V6zM7 15l5-10 5 10",
  "phone": "M6 2h12v20H6zm4 17h4",
  "orbit": "M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM2 15c-2-5 18-12 20-7S4 20 2 15Z",
  "moon": "M20 16A9 9 0 0 1 8 3a9 9 0 1 0 12 13Z",
  "cycle": "M3 10a9 9 0 0 1 16-5l2 3m0-6v6h-6m6 6a9 9 0 0 1-16 5l-2-3m0 6v-6h6",
  "bolt": "m13 2-9 12h7l-1 8 10-13h-7z",
  "cube": "M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5m-9 5v10",
  "spark": "m12 2 2 7 8 3-8 2-2 8-3-8-7-2 7-3z"
};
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
    section.classList.add('is-armed');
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

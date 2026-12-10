import { DOCUMENT } from '@angular/common';
import { Component, HostListener, inject, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { getSiteCopy } from '../../core/i18n/site-copy';

@Component({
  selector: 'app-site-shell',
  standalone: true,
  templateUrl: './site-shell.component.html',
  styleUrl: './site-shell.component.css',
})
export class SiteShellComponent {
  protected readonly menuOpen = signal(false);
  protected readonly languageMenuOpen = signal(false);
  protected readonly hasScrolled = signal(false);
  protected readonly currentYear = new Date().getFullYear();
  protected readonly isEnglish = signal(false);
  protected readonly copy: ReturnType<typeof getSiteCopy>;
  private readonly document = inject(DOCUMENT);

  constructor(router: Router) {
    const isEnglish = router.url.startsWith('/en');
    this.copy = getSiteCopy(isEnglish);
    this.document.documentElement.lang = isEnglish ? 'en' : 'pt-BR';
    this.updateScrollState();
    this.isEnglish.set(isEnglish);
    router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) this.isEnglish.set(event.urlAfterRedirects.startsWith('/en'));
    });
  }

  @HostListener('window:scroll')
  protected updateScrollState(): void {
    this.hasScrolled.set(typeof window !== 'undefined' && window.scrollY > 12);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
    this.languageMenuOpen.set(false);
  }

  protected toggleLanguageMenu(): void {
    this.languageMenuOpen.update((open) => !open);
  }

  @HostListener('document:click', ['$event'])
  protected closeLanguageMenuOnOutsideClick(event: MouseEvent): void {
    const target = event.target;
    if (target instanceof Element && !target.closest('.language-switcher')) {
      this.languageMenuOpen.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  protected closeLanguageMenuOnEscape(): void {
    this.closeLanguageMenu();
  }

  protected closeLanguageMenu(): void {
    this.languageMenuOpen.set(false);
  }
}

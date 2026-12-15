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
  protected copy: ReturnType<typeof getSiteCopy> = getSiteCopy(false);
  private readonly document = inject(DOCUMENT);

  constructor(router: Router) {
    this.updateLanguage(router.url);
    this.updateScrollState();
    router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) this.updateLanguage(event.urlAfterRedirects);
    });
  }

  private updateLanguage(url: string): void {
    const isEnglish = url.startsWith('/en');
    this.isEnglish.set(isEnglish);
    this.copy = getSiteCopy(isEnglish);
    this.document.documentElement.lang = isEnglish ? 'en' : 'pt-BR';
  }

  @HostListener('window:scroll')
  protected updateScrollState(): void {
    this.hasScrolled.set(typeof window !== 'undefined' && window.scrollY > 12);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
    this.languageMenuOpen.set(false);
  }

  protected toggleMobileMenu(): void {
    if (this.menuOpen()) {
      this.closeMobileMenu(true);
      return;
    }
    this.menuOpen.set(true);
    this.document.defaultView?.requestAnimationFrame(() => {
      this.document.querySelector<HTMLElement>('#mobile-navigation a')?.focus();
    });
  }

  protected closeMobileMenu(returnFocus = false): void {
    this.menuOpen.set(false);
    if (returnFocus) {
      this.document.defaultView?.requestAnimationFrame(() => {
        this.document.getElementById('mobile-menu-toggle')?.focus();
      });
    }
  }

  @HostListener('window:resize')
  protected closeMobileMenuOnDesktop(): void {
    if ((this.document.defaultView?.innerWidth ?? 0) > 760 && this.menuOpen()) {
      this.closeMenu();
    }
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
    if (this.menuOpen() && target instanceof Element && !target.closest('.mobile-menu')) {
      this.closeMobileMenu(true);
    }
  }

  @HostListener('document:keydown.escape')
  protected closeLanguageMenuOnEscape(): void {
    this.closeLanguageMenu();
    if (this.menuOpen()) this.closeMobileMenu(true);
  }

  protected closeLanguageMenu(): void {
    this.languageMenuOpen.set(false);
  }
}

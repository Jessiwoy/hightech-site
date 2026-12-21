import { equivalentPage } from '../../core/i18n/page-language';
import { DOCUMENT } from '@angular/common';
import { afterNextRender, Component, HostListener, inject, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { getSiteCopy } from '../../core/i18n/site-copy';

@Component({
  selector: 'app-site-shell',
  standalone: true,
  templateUrl: './site-shell.component.html',
  styleUrl: './site-shell.component.css',
  host: { '[class.phone-device]': 'isPhone()' },
})
export class SiteShellComponent {
  protected readonly menuOpen = signal(false);
  protected readonly languageMenuOpen = signal(false);
  protected readonly hasScrolled = signal(false);
  protected readonly currentYear = new Date().getFullYear();
  protected readonly isEnglish = signal(false);
  protected readonly isPhone = signal(false);
  protected copy: ReturnType<typeof getSiteCopy> = getSiteCopy(false);
  private readonly document = inject(DOCUMENT);

  constructor(private readonly router: Router) {
    afterNextRender(() => {
      const navigator = this.document.defaultView?.navigator;
      if (!navigator) return;
      const hints = navigator as Navigator & { userAgentData?: { mobile?: boolean } };
      const ua = navigator.userAgent;
      const isTablet = /iPad|Tablet|PlayBook|Silk/i.test(ua) || (/Android/i.test(ua) && !/Mobile/i.test(ua));
      const isPhone = /iPhone|iPod|Windows Phone|Android.*Mobile/i.test(ua) || hints.userAgentData?.mobile === true;
      this.isPhone.set(!isTablet && isPhone);
    });
    this.updateLanguage(router.url);
    this.updateScrollState();
    router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) this.updateLanguage(event.urlAfterRedirects);
    });
  }

  protected languageHref(english: boolean): string {
    return equivalentPage(this.router.url, english);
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

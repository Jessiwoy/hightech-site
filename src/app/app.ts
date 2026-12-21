import { getSiteCopy } from './core/i18n/site-copy';
import { Component, DOCUMENT, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { SiteShellComponent } from './shared/site-shell/site-shell.component';
import { equivalentPage } from './core/i18n/page-language';

const descriptions: Record<string, string> = {
  '/pt': getSiteCopy(false).heroLead,
  '/en': getSiteCopy(true).heroLead,
  '/pt/servicos': 'Conheça os serviços de desenvolvimento, modernização, integrações, consultoria e manutenção da HighTech.',
  '/en/services': 'Explore HighTech development, modernization, integration, consulting and maintenance services.',
  '/pt/sobre': 'Conheça a abordagem da HighTech para entender desafios e construir soluções de tecnologia.',
  '/en/about': 'Learn how HighTech understands challenges and builds technology solutions.',
  '/pt/contato': 'Conte sobre seu projeto ou comece uma conversa com a HighTech.',
  '/en/contact': 'Tell us about your project or start a conversation with HighTech.',
};

@Component({
  imports: [RouterOutlet, SiteShellComponent],
  selector: 'app-root',
  template: '<app-site-shell><router-outlet /></app-site-shell>',
})
export class App {
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
  private readonly meta = inject(Meta);

  constructor() {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) this.updateMetadata(event.urlAfterRedirects);
    });
  }

  private updateMetadata(url: string): void {
    const path = url.split(/[?#]/)[0];
    const description = descriptions[path];
    if (!description) return;
    const english = path.startsWith('/en');
    this.document.documentElement.lang = english ? 'en' : 'pt-BR';
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:description', content: description });
    const origin = 'https://hightech-site.vercel.app';
    const setLink = (rel: string, href: string, lang?: string) => {
      const selector = lang ? 'link[rel="' + rel + '"][hreflang="' + lang + '"]' : 'link[rel="' + rel + '"]';
      const link = this.document.head.querySelector<HTMLLinkElement>(selector) ?? this.document.createElement('link');
      link.rel = rel;
      link.href = href;
      if (lang) link.hreflang = lang;
      if (!link.parentNode) this.document.head.appendChild(link);
    };
    setLink('canonical', origin + path);
    setLink('alternate', origin + equivalentPage(path, false), 'pt-BR');
    setLink('alternate', origin + equivalentPage(path, true), 'en');
  }
}

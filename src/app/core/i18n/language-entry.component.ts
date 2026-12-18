import { afterNextRender, Component, DOCUMENT, inject } from '@angular/core';

@Component({
  selector: 'app-language-entry',
  standalone: true,
  template: '<main><a href="/pt">Português</a> · <a href="/en">English</a></main>',
})
export class LanguageEntryComponent {
  private readonly document = inject(DOCUMENT);

  constructor() {
    afterNextRender(() => {
      const browser = this.document.defaultView;
      if (!browser) return;
      const preferences = browser.navigator.languages?.length
        ? browser.navigator.languages : [browser.navigator.language];
      const language = preferences.map(item => item.toLowerCase().split('-')[0])
        .find(item => item === 'pt' || item === 'en') ?? 'pt';
      browser.location.replace('/' + language);
    });
  }
}


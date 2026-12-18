import { inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { pageTranslator } from '../../core/i18n/page-language';
import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
})
export class AboutComponent {
  protected readonly t = pageTranslator();
  protected readonly contactHref = inject(ActivatedRoute).snapshot.data['english'] ? '/en/contact' : '/pt/contato';
}

import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { getSiteCopy } from '../../../core/i18n/site-copy';

@Component({
  selector: 'app-experience-strip',
  standalone: true,
  templateUrl: './experience-strip.component.html',
  styleUrl: './experience-strip.component.css',
})
export class ExperienceStripComponent {
  protected readonly copy = getSiteCopy(inject(Router).url.startsWith('/en'));
  protected experiencePaused = false;
  protected readonly experienceNames = [
    'Bradesco', 'Bradesco Seguros', 'Fox News', 'Globo', 'gov.br',
    'MJV', 'Nexxera', 'Stefanini', 'Vizzoo',
  ];
}

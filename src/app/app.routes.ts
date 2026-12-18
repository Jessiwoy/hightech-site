import { getSiteCopy } from './core/i18n/site-copy';
import { LanguageEntryComponent } from './core/i18n/language-entry.component';
import { Routes } from '@angular/router';
import { AboutComponent } from './features/about/about.component';
import { ContactComponent } from './features/contact/contact.component';
import { HomeComponent } from './features/home/home.component';
import { ServicesComponent } from './features/services/services.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: LanguageEntryComponent },
  { path: 'pt', pathMatch: 'full', component: HomeComponent, title: 'Do planejamento ao código, conte com a HighTech.' },
  { path: 'pt/servicos', component: ServicesComponent, title: 'Serviços | HighTech' },
  { path: 'pt/sobre', component: AboutComponent, title: 'Sobre | HighTech' },
  { path: 'pt/contato', component: ContactComponent, title: 'Contato | HighTech' },
  { path: 'en', pathMatch: 'full', component: HomeComponent, data: { english: true }, title: getSiteCopy(true).heroTitle },
  { path: 'en/services', component: ServicesComponent, data: { english: true }, title: 'Services | HighTech' },
  { path: 'en/about', component: AboutComponent, data: { english: true }, title: 'About | HighTech' },
  { path: 'en/contact', component: ContactComponent, data: { english: true }, title: 'Contact | HighTech' },
  { path: '**', redirectTo: 'pt' },
];

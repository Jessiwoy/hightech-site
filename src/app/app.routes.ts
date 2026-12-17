import { Routes } from '@angular/router';
import { AboutComponent } from './features/about/about.component';
import { ContactComponent } from './features/contact/contact.component';
import { HomeComponent } from './features/home/home.component';
import { ServicesComponent } from './features/services/services.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'pt' },
  { path: 'pt', pathMatch: 'full', component: HomeComponent, title: 'Do planejamento ao código, conte com a HighTech.' },
  { path: 'pt/servicos', component: ServicesComponent, title: 'Serviços | HighTech' },
  { path: 'pt/sobre', component: AboutComponent, title: 'Sobre | HighTech' },
  { path: 'pt/contato', component: ContactComponent, title: 'Contato | HighTech' },
  { path: 'en', pathMatch: 'full', component: HomeComponent, title: 'HighTech | Systems that make sense for your business' },
  { path: '**', redirectTo: 'pt' },
];

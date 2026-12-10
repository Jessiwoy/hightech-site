import { Routes } from '@angular/router';
import { AboutComponent } from './features/about/about.component';
import { HomeComponent } from './features/home/home.component';
import { ServicesComponent } from './features/services/services.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'pt' },
  { path: 'pt', pathMatch: 'full', component: HomeComponent, title: 'HighTech | Sistemas que fazem sentido para o seu negócio' },
  { path: 'pt/servicos', component: ServicesComponent, title: 'Serviços | HighTech' },
  { path: 'pt/sobre', component: AboutComponent, title: 'Sobre | HighTech' },
  { path: 'en', pathMatch: 'full', component: HomeComponent, title: 'HighTech | Systems that make sense for your business' },
  { path: '**', redirectTo: 'pt' },
];

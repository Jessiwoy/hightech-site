import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'pt' },
  { path: 'pt', component: HomeComponent, title: 'HighTech | Sistemas que fazem sentido para o seu negócio' },
  { path: 'en', component: HomeComponent, title: 'HighTech | Systems that make sense for your business' },
  { path: '**', redirectTo: 'pt' },
];

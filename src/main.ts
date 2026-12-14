/// <reference types="@angular/localize" />

import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

const isEnglish = window.location.pathname.startsWith('/en');
document.documentElement.lang = isEnglish ? 'en' : 'pt-BR';

bootstrapApplication(App, appConfig).catch((err) => console.error(err));

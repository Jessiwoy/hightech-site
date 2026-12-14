import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SiteShellComponent } from './shared/site-shell/site-shell.component';

@Component({
  imports: [RouterOutlet, SiteShellComponent],
  selector: 'app-root',
  template: '<app-site-shell><router-outlet /></app-site-shell>',
})
export class App {
}

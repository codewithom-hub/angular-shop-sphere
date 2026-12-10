import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { routeFadeAnimation } from './animations/route-animations';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  animations: [routeFadeAnimation]
})
export class AppComponent {
  title = 'shop-sphere';

  prepareRoute(outlet: RouterOutlet) {
    return outlet && outlet.activatedRouteData && outlet.activatedRouteData['animation'];
  }
}

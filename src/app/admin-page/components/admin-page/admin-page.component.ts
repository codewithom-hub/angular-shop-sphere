import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-page',
  templateUrl: './admin-page.component.html',
  styleUrl: './admin-page.component.scss'
})
export class AdminPageComponent {

  constructor(
    private route: Router
  ) { }

  isUrlActive(routePath: string): boolean {
    if (routePath === '/' || routePath === '') {
      return this.route.url === '/';
    }
    return this.route.url.startsWith(routePath);
  }

  goToAll(){
    this.route.navigate(['admin/all-sections'])
  }
  goToOverview(){
    this.route.navigate(['admin/overview'])
  }
  goToProducts(){
    this.route.navigate(['admin/products'])
  }
  goToOrders(){
    this.route.navigate(['admin/orders'])
  }
  goToSettings(){
    this.route.navigate(['admin/settings'])
  }

}

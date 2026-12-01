import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';


@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  imports: [
    MatIconModule
  ]
})
export class HeaderComponent {

  constructor( private route:Router){}

  isUrlActive(routePath: string){
    return this.route.url === routePath;
  }

  // naviagtion methods
  goToHome(){
    this.route.navigate([''])
  }

  goToProducts(){
    this.route.navigate(['product'])
  }

  goToAdmin(){
    this.route.navigate(['admin'])
  }

  goToBag(){
    this.route.navigate(['bag'])
  }

  goToWishlist(){
    this.route.navigate(['wishlist'])
  }
}

import { Component, OnInit } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { BagService } from '../shared-services/bag-services/bag.service';
import { Bag } from '../models/bag.model';


@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  imports: [
    MatIconModule
  ]
})
export class HeaderComponent implements OnInit {

  bagItemList: Bag[] = []
  ItemCount: number = 0

  constructor(private route: Router, private bagData: BagService) { }

  ngOnInit(): void {
    this.bagItemList = this.bagData.bagList

    this.bagData.bagCount$.subscribe(count => {
      this.ItemCount = count;
    })
  }

  isUrlActive(routePath: string): boolean {
    if (routePath === '/' || routePath === '') {
      return this.route.url === '/';
    }
    return this.route.url.startsWith(routePath);
  }



  // naviagtion methods
  goToHome() {
    this.route.navigate([''])
  }

  goToProducts() {
    this.route.navigate(['product'])
  }

  goToAdmin() {
    this.route.navigate(['admin'])
  }

  goToBag() {
    this.route.navigate(['bag'])
  }

  goToWishlist() {
    this.route.navigate(['wishlist'])
  }
}

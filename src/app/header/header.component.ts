import { Component, OnInit } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { BagService } from '../shared-services/bag-services/bag.service';
import { Bag } from '../models/bag.model';
import { WishlistService } from '../shared-services/wishlist-services/wishlist.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { ProductServiceService } from '../shared-services/product-services/product-service.service';


@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  imports: [
    MatIconModule,
    MatFormFieldModule,
    ReactiveFormsModule,
    MatInputModule
  ]
})
export class HeaderComponent implements OnInit {

  bagItemList: Bag[] = [];
  bagCount: number = 0;
  wishlistCount: number = 0;
  searchValue = new FormControl('');
  isAdminLoggedIn = true;

  constructor(
    private route: Router, 
    private bagData: BagService,
    private wishlistData: WishlistService,
    private productService: ProductServiceService
  ) { }

  ngOnInit(): void {
    this.bagItemList = this.bagData.bagList

    this.bagData.bagCount$.subscribe(count => {
      this.bagCount = count;
    })

    this.wishlistData.wishlistCount$.subscribe( count =>{
      this.wishlistCount =  count;
    })
  }

  isUrlActive(routePath: string): boolean {
    if (routePath === '/' || routePath === '') {
      return this.route.url === '/';
    }
    return this.route.url.startsWith(routePath);
  }

  searchProduct(params:any){
    this.productService.productName(params);
    this.route.navigate(['product']);
    this.searchValue.reset('');
  }

  openAdminLogin(){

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

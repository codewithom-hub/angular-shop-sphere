import { Component } from '@angular/core';
import { BagService } from '../../../shared-services/bag-services/bag.service';
import { WishlistService } from '../../../shared-services/wishlist-services/wishlist.service';
import { CheckoutService } from '../../../shared-services/checkout-services/checkout.service';
import { ProductServiceService } from '../../../shared-services/product-services/product-service.service';
import { AuthServiceService } from '../../../shared-services/auth-services/auth-service.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-setting-section',
  templateUrl: './setting-section.component.html',
  styleUrl: './setting-section.component.scss'
})
export class SettingSectionComponent {

  constructor(
    private bagService: BagService,
    private wishlistService: WishlistService,
    private checkoutService: CheckoutService,
    private productService: ProductServiceService,
    private authService: AuthServiceService,
    private route: Router
  ){}

  clearLocalData(){
    localStorage.clear();

    this.checkoutService.clearOrder();
    this.bagService.clearBag();
    this.wishlistService.clearWishlist();
    this.productService.clearProduct();
  }

  adminLogout(){
    this.authService.logout()
    this.route.navigate(['/'])
  }
}

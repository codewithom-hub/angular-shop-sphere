import { Component, OnInit } from '@angular/core';
import { Product } from '../../../models/product.model';
import { WishlistService } from '../../../shared-services/wishlist-services/wishlist.service';
import { BagService } from '../../../shared-services/bag-services/bag.service';

@Component({
  selector: 'app-wishlist-page',
  templateUrl: './wishlist-page.component.html',
  styleUrl: './wishlist-page.component.scss'
})
export class WishlistPageComponent implements OnInit {

  wishlistedProducts: Product[] = []
  Math = Math;
  constructor(
    private wishlistProductService: WishlistService,
    private bagService: BagService
  ) { }

  ngOnInit(): void {
    this.wishlistedProducts = this.wishlistProductService.wishlistProductList
  }

  //add to abg methods
  addProduct(product: any) {
    this.bagService.addToBag(product);
    
  }

  // add to wishlist
  addToWishlist(product: any) {

  }

}

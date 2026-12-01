import { Component, OnInit } from '@angular/core';
import { Product } from '../../../models/product.model';
import { WishlistService } from '../../../shared-services/wishlist-services/wishlist.service';

@Component({
  selector: 'app-wishlist-page',
  templateUrl: './wishlist-page.component.html',
  styleUrl: './wishlist-page.component.scss'
})
export class WishlistPageComponent implements OnInit{

  wishlistedProducts:Product[] = []

  constructor(private wishlistProductService:WishlistService){}

  ngOnInit(): void {
    this.wishlistedProducts = this.wishlistProductService.wishlistProductList
  }

}

import { Injectable } from '@angular/core';
import { Product } from '../../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {

  wishlistProductList: Product[] =[]

  constructor() { }

  

  addToWishlist(product:any){
    this.wishlistProductList.push(product)
  }
}

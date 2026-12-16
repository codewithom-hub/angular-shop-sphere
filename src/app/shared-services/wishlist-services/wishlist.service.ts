import { Injectable } from '@angular/core';
import { Product } from '../../models/product.model';
import { BehaviorSubject } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {

  wishlistProductList: Product[] = []

  constructor(private _snackBar: MatSnackBar) {
    const savedData = localStorage.getItem('my_wishlist');
    if (savedData) {
      this.wishlistProductList = JSON.parse(savedData);
      this.updateWishlistCount(); 
    }

  }
  private wishlistCountSubject = new BehaviorSubject<number>(0);
  wishlistCount$ = this.wishlistCountSubject.asObservable();

  updateWishlistCount() {
    this.wishlistCountSubject.next(this.wishlistProductList.length)
    localStorage.setItem('my_wishlist', JSON.stringify(this.wishlistProductList));

  }

  addToWishlist(product: any) {

    const isAdded = this.wishlistProductList.find(
      item => item.id === product.id
    )

    if (!isAdded) {
      this.wishlistProductList.push({ ...product });
    }
    this.updateWishlistCount();
    this.openBagSnackBar()

  }

  openBagSnackBar() {
    this._snackBar.open('Wishlisted','',{
      duration: 300,
      horizontalPosition: 'center',
      verticalPosition: 'top',
      panelClass: 'shopsphere-snackbar'
    });
  }

  removeFromWishlist(productId: any) {
    const index = this.wishlistProductList.findIndex(
      item => item.id === productId
    );

    if (index !== -1) {
      this.wishlistProductList.splice(index, 1);
      this.updateWishlistCount();
    }
  }

  toggleWishlist(product: any) {
    const exists = this.wishlistProductList.some(item => item.id === product.id);
    if (exists) {
      this.removeFromWishlist(product.id);
    } else {
      this.addToWishlist(product);
    }
  }

  isInWishlist(productId: number): boolean {
    return this.wishlistProductList.some(item => item.id === productId);
  }

  clearWishlist(){
    this.wishlistProductList = [];
    this.wishlistCountSubject.next(0);
    localStorage.removeItem('my_wishlist');

  }
}

import { Component, OnInit } from '@angular/core';
import { Product } from '../../../models/product.model';
import { WishlistService } from '../../../shared-services/wishlist-services/wishlist.service';
import { BagService } from '../../../shared-services/bag-services/bag.service';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { ProductDialogComponent } from '../../../product-dialog/product-dialog/product-dialog.component';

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
    private bagService: BagService,
    private route : Router,
    private dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.wishlistedProducts = this.wishlistProductService.wishlistProductList
  }

  //add to abg methods
  addProduct(product: any) {
    this.bagService.addToBag(product);
    
  }

  emptyList(){
    this.wishlistedProducts = [];
    this.wishlistProductService.clearWishlist();
  }

  // toggle to wishlist
  toggleWishlist(product: any){
    this.wishlistProductService.toggleWishlist(product)
  }

  goToProduct(){
    this.route.navigate(['product'])
  }

  openDialog(product:any){
    this.dialog.open(ProductDialogComponent,{
      data: product
    });
  }

}

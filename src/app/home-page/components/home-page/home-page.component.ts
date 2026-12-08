import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProductServiceService } from '../../../shared-services/product-services/product-service.service';
import { Product } from '../../../models/product.model';
import { WishlistService } from '../../../shared-services/wishlist-services/wishlist.service';
import { BagService } from '../../../shared-services/bag-services/bag.service';

@Component({
  selector: 'app-home-page',
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss'
})
export class HomePageComponent implements OnInit {

  productList: Product[] = []
  categoryList = []
  constructor(
    private routes: Router,
    private productService: ProductServiceService,
    private bagService: BagService,
    private wishlistService: WishlistService
  ) { }

  ngOnInit(): void {
    this.productService.getProduct().subscribe((data: any) => {
      this.productList = data.products;
    });

    this.productService.getCategory().subscribe((res:any) => {
      this.categoryList = res;
    })
  }

  trendingProductList: Product[] = { ...this.productList }

  //navigate method
  goToProduct() {
    this.routes.navigate(['product']);
  }

  //add to abg methods
  addProduct(product: any) {
    this.bagService.addToBag(product);
  }

  clickedCategory(data:any){
    this.productService.changeCategory(data);
    this.routes.navigate(['product']);
  }


  toggleWishlist(product: any) {
    this.wishlistService.toggleWishlist(product);
    this.wishlistService.isInWishlist(product.id);
  }

  isWishlisted(productId: number): boolean {
  return this.wishlistService.wishlistProductList.some(
    item => item.id === productId
  );
}

}


import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProductServiceService } from '../../../shared-services/product-services/product-service.service';
import { Product } from '../../../models/product.model';
import { WishlistService } from '../../../shared-services/wishlist-services/wishlist.service';
import { BagService } from '../../../shared-services/bag-services/bag.service';
import { MatDialog } from '@angular/material/dialog';
import { ProductDialogComponent } from '../../../product-dialog/product-dialog/product-dialog.component';

@Component({
  selector: 'app-home-page',
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss'
})
export class HomePageComponent implements OnInit {

  productList: Product[] = [];
  categoryList = [];

  trendingProductList: Product[] = [];
  isLoading = true;
  arrayItems = Array(4).fill(0);

  constructor(
    private routes: Router,
    private productService: ProductServiceService,
    private bagService: BagService,
    private wishlistService: WishlistService,
    private dialog: MatDialog
  ) { }

  ngOnInit(): void {

    // Listen for product list changes
    this.productService.products$.subscribe((products: Product[]) => {
      const list = products.filter(p =>
        p.status.toLocaleLowerCase() !== 'inactive'
      )
      this.productList = list;

      // Show top 4 products on homepage
      this.trendingProductList = products.slice(0, 4);

    });

    //loading
    this.productService.loading$.subscribe( loading =>{
      this.isLoading = loading;
    })

    // Fetch products through service
    this.productService.loadProducts();

    // Get categories
    this.productService.getCategory().subscribe((res: any) => {
      this.categoryList = res;
    });

  }

  // Navigate to product page
  goToProduct() {
    this.routes.navigate(['product']);
  }

  // Add to bag
  addProduct(product: any) {
    this.bagService.addToBag(product);
  }

  // Category navigation
  clickedCategory(data: any) {
    this.productService.changeCategory(data);
    this.routes.navigate(['product']);
  }

  // Wishlist
  toggleWishlist(product: any) {
    this.wishlistService.toggleWishlist(product);
  }

  isWishlisted(productId: number): boolean {
    return this.wishlistService.wishlistProductList.some(
      item => item.id === productId
    );
  }

  openDialog(product:any){
      this.dialog.open(ProductDialogComponent,{
        data: product
      });
    }

}

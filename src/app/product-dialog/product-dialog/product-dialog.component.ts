import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { Product } from '../../models';
import { BagService } from '../../shared-services/bag-services/bag.service';
import { WishlistService } from '../../shared-services/wishlist-services/wishlist.service';


@Component({
  selector: 'app-product-dialog',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatIconModule],
  templateUrl: './product-dialog.component.html',
  styleUrl: './product-dialog.component.scss'
})
export class ProductDialogComponent implements OnInit {

  productDetail!: Product;

  constructor(
    private dialogRef: MatDialogRef<ProductDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Product,
    private bagService: BagService,
    private wishlistService: WishlistService
  ) { }

  ngOnInit(): void {
    this.productDetail = this.data;
  }

  addProduct(product: Product): void {
    this.bagService.addToBag(product);
  }

  toggleWishlist(product: Product): void {
    this.wishlistService.toggleWishlist(product);
  }

  isWishlisted(productId: number): boolean {
    return this.wishlistService.wishlistProductList.some(
      item => item.id === productId
    );
  }

  getInitials(name: string): string {
    if (!name) return '?';
    return name
      .split(/[\s_]+/)
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }
}

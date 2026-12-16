import { Component, OnInit } from '@angular/core';
import { BagService } from '../../../shared-services/bag-services/bag.service';
import { Bag } from '../../../models/bag.model';
import { Router } from '@angular/router';
import { CheckoutService } from '../../../shared-services/checkout-services/checkout.service';
import { ProductServiceService } from '../../../shared-services/product-services/product-service.service';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-bag-page',
  templateUrl: './bag-page.component.html',
  styleUrl: './bag-page.component.scss'
})
export class BagPageComponent implements OnInit {

  // product in bag
  bagData: Bag[] = [];

  // coupon properties
  subtotal: number = 0;
  couponCode: any = new FormControl('');
  discountPercentage: number = 0;
  discountPrice: number = 0;
  hintMsg: string = 'Invalid coupon code';
  totalPrice: number = 0;

  constructor(
    private bagService: BagService,
    private checkoutService: CheckoutService,
    private productService: ProductServiceService,
    private route: Router
  ) { }

  ngOnInit(): void {
    this.productService.loadProducts();
    this.bagData = this.bagService.bagList;

    this.bagService.subTotal$.subscribe(res => {
      this.subtotal = res;
      this.finalTotal(); // Recalculates discountPrice & totalPrice automatically on +/- clicks
    });
  }

  // Helper to get live stock from ProductServiceService
  getAvailableStock(item: any): number {
    const productId = item.id ?? item.product?.id;
    const liveProduct = this.productService.getProduct().find(p => p.id === productId);
    return liveProduct ? (liveProduct.stock ?? 0) : (item.stock ?? 0);
  }

  isMaxStockReached(item: any): boolean {
    return item.quantity >= this.getAvailableStock(item);
  }

  // bag list methods
  removeItem(product: any) {
    this.bagService.removeFromBag(product);
    this.bagService.updateSubtotal();
  }

  increaseQuantity(product: any) {
    const maxStock = this.getAvailableStock(product);
    if (product.quantity < maxStock) {
      product.quantity++;
      this.bagService.updateSubtotal();
    }
  }

  decreaseQuantity(product: any) {
    if (product.quantity > 1) {
      product.quantity -= 1;
    } else {
      this.removeItem(product);
    }
    this.bagService.updateSubtotal();
  }

  emptyBag() {
    this.bagData = [];
    this.discountPercentage = 0;
    this.discountPrice = 0;
    this.couponCode.reset('');
    this.bagService.clearBag();
  }

  // coupon methods
  applyCoupon() {
    const value = this.couponCode.value || '';
    const code = value.trim().toUpperCase();

    if (code.startsWith('COUPON') && code.length > 6) {
      const discountValue = Number(code.slice(6));
      if (!isNaN(discountValue) && discountValue > 0 && discountValue <= 100) {
        this.discountPercentage = discountValue;
        this.couponCode.setErrors(null);
      } else {
        this.triggerInvalidCoupon();
        this.discountPercentage = 0;
      }
    } else {
      this.triggerInvalidCoupon();
      this.discountPercentage = 0;
    }

    this.finalTotal();
  }

  triggerInvalidCoupon() {
    this.couponCode.setErrors({ invalidCoupon: true });
  }

  finalTotal() {
    this.discountPrice = Math.round((this.subtotal * this.discountPercentage) / 100);
    this.totalPrice = Math.max(0, this.subtotal - this.discountPrice);
  }

  // checkout redirect method
  goToCheckout() {
    this.checkoutService.orderDetail(this.bagData, this.discountPrice, this.totalPrice);
    this.route.navigate(['checkout']);
  }

  goToProduct() {
    this.route.navigate(['product']);
  }
}

import { Component, OnInit } from '@angular/core';
import { BagService } from '../../../shared-services/bag-services/bag.service';
import { Bag } from '../../../models/bag.model';
import { Router } from '@angular/router';
import { CheckoutService } from '../../../shared-services/checkout-services/checkout.service';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-bag-page',
  templateUrl: './bag-page.component.html',
  styleUrl: './bag-page.component.scss'
})
export class BagPageComponent implements OnInit {

  //product in bag
  bagData: Bag[] = []


  // coupon properties
  subtotal: number = 0
  couponCode: any = new FormControl('');
  discountPercentage: number = 0;
  discountPrice: number = 0;
  hintMsg: string = 'Inavlid coupon code'
  totalPrice: number = 0;

  constructor(
    private bagService: BagService,
    private checkoutService : CheckoutService,
    private route: Router
  ) { }

  ngOnInit(): void {
    this.bagData = this.bagService.bagList;

    this.bagService.subTotal$.subscribe(res => {
      this.subtotal = res;
      this.totalPrice = res;
    })

  }



  //bag list methods
  removeItem(product: any) {
    this.bagService.removeFromBag(product)
    this.bagService.updateSubtotal()
  }

  increaseQuantity(product: any) {
    product.quantity++;
    this.bagService.updateSubtotal()
  }

  decreaseQuantity(product: any) {
    if (product.quantity > 1) {
      product.quantity -= 1;
    } else {
      this.removeItem(product);
    }
    this.bagService.updateSubtotal()
  }

  emptyBag(){
    this.bagData = [];
    this.bagService.clearBag();
  }

  //coupon methods
  applyCoupon() {
    const value = this.couponCode.value || '';
    const code = value.trim().toUpperCase();

    if (code.startsWith('COUPON') && code.length > 6) {
      const discountValue = code.slice(6);
      const discountPercent = Number(discountValue);

      this.discountPercentage = discountPercent;
    } else {
      this.triggerInvalidCoupon()
      this.discountPercentage = 0
    }

    this.finalTotal();
  }

  triggerInvalidCoupon(){
    this.couponCode.setErrors({ invalidCoupon : true })
  }

  finalTotal() {
    this.discountPrice = Math.round((this.subtotal * this.discountPercentage) / 100);
    this.totalPrice = this.subtotal - this.discountPrice;
  }

  //checkout redirect method
  goToCheckout() {
    this.route.navigate(['checkout']);

    const product = this.bagData;
    const discountPrice = this.discountPrice;
    const finalPrice = this.totalPrice; 

    
    this.checkoutService.orderDetail(product, discountPrice, finalPrice);

    console.log(discountPrice,finalPrice,product)
  }

  goToProduct(){
    this.route.navigate(['product'])
  }
}

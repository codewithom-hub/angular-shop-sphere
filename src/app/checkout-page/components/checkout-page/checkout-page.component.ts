import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CheckoutService } from '../../../shared-services/checkout-services/checkout.service';
import { Bag } from '../../../models/bag.model';
import { Router } from '@angular/router';
import { BagService } from '../../../shared-services/bag-services/bag.service';

@Component({
  selector: 'app-checkout-page',
  templateUrl: './checkout-page.component.html',
  styleUrl: './checkout-page.component.scss'
})
export class CheckoutPageComponent implements OnInit {

  checkoutList: Bag[] = []
  chk_discountPrice: number = 0
  chk_finalPrice: number = 0
  orderForm: FormGroup

  constructor(
    private fb: FormBuilder,
    private checkoutService: CheckoutService,
    private router: Router,
    private bagService: BagService
  ) {

    this.orderForm = this.fb.group({
      name: ['', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(50),
        Validators.pattern(/^[a-zA-Z\s.'-]+$/)
      ]],
      email: ['', [Validators.email, Validators.required]],
      phone: ['', [
        Validators.required,
        Validators.pattern(/^\+?[0-9\s\-()]{10,15}$/)
      ]],
      address: ['', [
        Validators.required, Validators.minLength(5),
        Validators.maxLength(200),
        Validators.pattern(/^[a-zA-Z0-9\s,.\-\/#]+$/)
      ]],
      city: ['', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(50),
        Validators.pattern(/^[a-zA-Z\s\-]+$/)
      ]],
      pinCode: ['', [
        Validators.required,
        Validators.pattern(/^[1-9][0-9]{5}$/)
      ]],
      delivery: ['Standard', Validators.required],
      payment: ['COD', Validators.required]
    });
  }

  ngOnInit(): void {
    this.checkoutList = this.checkoutService.orderProductList;

    this.chk_discountPrice = this.checkoutService.discountPrice;

    this.chk_finalPrice = this.checkoutService.finalPrice;
  }

  placeOrder() {
    const formValues = this.orderForm.value;
    this.checkoutService.placeOrderDetail(formValues);

    this.bagService.clearBag();

    this.router.navigate(['/checkout/order-success']);
  }

}

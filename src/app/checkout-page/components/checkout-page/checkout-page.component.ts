import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-checkout-page',
  templateUrl: './checkout-page.component.html',
  styleUrl: './checkout-page.component.scss'
})
export class CheckoutPageComponent {

  orderForm: FormGroup
  constructor(private fb : FormBuilder){

    this.orderForm = this.fb.group({
      name : ['', Validators.required],
      email : ['', [Validators.email, Validators.required]],
      phone : ['', Validators.required],
      address : ['', Validators.required],
      city : ['', Validators.required],
      pinCode : ['', Validators.required],
      delivery : ['Standard', Validators.required],
      payment : ['COD', Validators.required]
    });
  }


}

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { CheckoutPageComponent } from './components/checkout-page/checkout-page.component';
import { OrderSuccessComponent } from './components/order-success/order-success.component';

const routes : Routes = [
  {
    path : '',
    pathMatch :'full',
    component: CheckoutPageComponent
  },
  { 
    path: 'order-success', component: OrderSuccessComponent
  }
]

@NgModule({
  declarations: [],
  imports: [
    RouterModule.forChild(routes)
  ],
  exports:[
    RouterModule
  ]
})
export class CheckoutRoutingModule { }

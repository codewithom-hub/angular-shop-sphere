import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Order } from '../../../models/order.model';
import { CheckoutService } from '../../../shared-services/checkout-services/checkout.service';

@Component({
  selector: 'app-order-success',
  templateUrl: './order-success.component.html',
  styleUrl: './order-success.component.scss'
})
export class OrderSuccessComponent implements OnInit{

  order: Order | null = null;

  constructor(
    private checkoutService: CheckoutService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.order = this.checkoutService.latestOrder;
  }

  keepExploring(): void {
    this.router.navigate(['product']);
  }
}

import { Component, OnInit } from '@angular/core';
import { ProductServiceService } from '../../../shared-services/product-services/product-service.service';
import { CheckoutService } from '../../../shared-services/checkout-services/checkout.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-overview-section',
  templateUrl: './overview-section.component.html',
  styleUrl: './overview-section.component.scss'
})
export class OverviewSectionComponent implements OnInit {

  totalRevenue = 0;
  totalProducts = 0;
  activeProducts = 0;
  totalOrders = 0;


  constructor(
    private productService: ProductServiceService,
    private checkoutService: CheckoutService,
    private route: Router
  ) {

  }

  ngOnInit(): void {
    this.productService.loadProducts();

    this.productService.products$.subscribe(data => {
      this.totalProducts = data.length;
    })

    this.productService.activeSubject$.subscribe(data => {
      this.activeProducts = data;
    })

    this.checkoutService.totalRevenue$.subscribe( data =>{
      this.totalRevenue = data;
    })

    this.checkoutService.totalOrder$.subscribe( data =>{
      this.totalOrders = data;
    })
  }


  goToProduct(){
    this.route.navigate(['/admin/products'])
  }

  goToOrder(){
    this.route.navigate(['/admin/orders'])
  }
}

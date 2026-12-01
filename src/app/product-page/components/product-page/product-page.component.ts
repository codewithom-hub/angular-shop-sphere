import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProductServiceService } from '../../../shared-services/product-services/product-service.service';
import { Product } from '../../../models/product.model';

@Component({
  selector: 'app-product-page',
  templateUrl: './product-page.component.html',
  styleUrl: './product-page.component.scss'
})
export class ProductPageComponent implements OnInit {

    productList: Product[] = []
  
    constructor(private routes:Router, private productData:ProductServiceService){}
  
  
     ngOnInit() {
      this.productData.getProduct().subscribe((data:any) => {
          this.productList = data.products;
        }
      );
    }
}

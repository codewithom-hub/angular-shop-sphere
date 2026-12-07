import { Component, OnInit } from '@angular/core';
import { ProductServiceService } from '../../../shared-services/product-services/product-service.service';
import { AgGridAngular } from 'ag-grid-angular';
import type { ColDef } from 'ag-grid-community';
import { Product } from '../../../models/product.model';

@Component({
  selector: 'app-products-section',
  templateUrl: './products-section.component.html',
  styleUrl: './products-section.component.scss'
})
export class ProductsSectionComponent implements OnInit {

  categoryList = [];
  productList: Product[] = [];

  constructor(private service: ProductServiceService) { }

  ngOnInit(): void {
    this.service.getCategory().subscribe((data: any) => {
      this.categoryList = data;
    });

    this.service.getProduct().subscribe((data: any) => {
      this.productList = data;
    })
  }

  rowData = [
    { make: "Tesla", model: "Model Y", price: 64950, electric: true },
    { make: "Ford", model: "F-Series", price: 33850, electric: false },
    { make: "Toyota", model: "Corolla", price: 29600, electric: false },
  ];

  colDefs: ColDef[] = [
    { field: "checkbox" },
    { field: "product/image" },
    { field: "category" },
    { field: "price" },
    { field: "stock" },
    { field: "status" },
    { field: "rating" },
    { field: "actions" }
  ];


}

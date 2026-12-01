import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProductServiceService } from '../../../shared-services/product-services/product-service.service';
import { Product } from '../../../models/product.model';
import { FormBuilder, FormGroup } from '@angular/forms';
import { BagService } from '../../../shared-services/bag-services/bag.service';

@Component({
  selector: 'app-product-page',
  templateUrl: './product-page.component.html',
  styleUrl: './product-page.component.scss'
})
export class ProductPageComponent implements OnInit {

  productList: Product[] = []
  categoryList = []
  value = 0;
  filterForm: FormGroup

  Math = Math;
  constructor(
    private routes: Router,
    private dataService: ProductServiceService,
    private bagService: BagService,
    private fb: FormBuilder
  ) {
    this.filterForm = this.fb.group({
      search: [''],
      category: ['allcategory'],
      maxPrice: 0,
      sortBy: ['popularity']
    });
  }

  defaultFilters = {
    search: '',
    category: 'allcategory',
    maxPrice: 0,
    sortBy: 'popularity'
  }

  ngOnInit() {
    this.dataService.getProduct().subscribe((data: any) => {
      this.productList = data.products;
    });

    this.dataService.getCategory().subscribe((data: any) => {
      this.categoryList = data;
    });
  }


  //filter form methods
  hasActiveFilters(): boolean {
    const current = this.filterForm.value;
    return (
      current.search?.trim() !== this.defaultFilters.search ||
      current.category !== this.defaultFilters.category ||
      current.maxPrice !== this.defaultFilters.maxPrice ||
      current.sortBy !== this.defaultFilters.sortBy
    );
  }

  clearFilters() {
    this.filterForm.reset(this.defaultFilters);
  }


  //add to abg methods
  addProduct(product:any){
    this.bagService.addToBag(product);
  }
}

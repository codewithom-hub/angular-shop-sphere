import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { ProductsSectionComponent } from '../products-section/products-section.component';
import { ProductServiceService } from '../../../shared-services/product-services/product-service.service';

@Component({
  selector: 'app-product-detail-dialog',
  templateUrl: './product-detail-dialog.component.html',
  styleUrl: './product-detail-dialog.component.scss'
})
export class ProductDetailDialogComponent implements OnInit {


  categoryList = [];
  constructor(private service: ProductServiceService) { }
  

  private fb = inject(FormBuilder);
  public dialogmemRef = inject(MatDialogRef<ProductsSectionComponent>);

  ngOnInit(): void {
    this.service.getCategory().subscribe( (data:any) => {
      this.categoryList = data;
    })
  }



  saveForm() {
  
  }
  cancelFrom() {
    
  }
}

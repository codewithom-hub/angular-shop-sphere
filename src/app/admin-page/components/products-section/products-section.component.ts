import { Component, inject, OnInit } from '@angular/core';
import { ProductServiceService } from '../../../shared-services/product-services/product-service.service';
import { AgGridAngular } from 'ag-grid-angular';
import type { ColDef } from 'ag-grid-community';
import { Product } from '../../../models/product.model';
import { formatCurrency } from '@angular/common';
import { ProductDetailDialogComponent } from '../product-detail-dialog/product-detail-dialog.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-products-section',
  templateUrl: './products-section.component.html',
  styleUrl: './products-section.component.scss'
})
export class ProductsSectionComponent implements OnInit {

  categoryList = [];
  productList: Product[] = [];
  rowData: Product[] = []

  public paginationPageSize = 9;


  constructor(private service: ProductServiceService) { }

  ngOnInit(): void {
    this.service.getCategory().subscribe((data: any) => {
      this.categoryList = data;
    });

    this.service.getProduct().subscribe((data: any) => {
      this.productList = data;
      this.rowData = data.products;
    });
  }

  private dialog = inject(MatDialog)


  openDialog(){
    const dialogRef = this.dialog.open(ProductDetailDialogComponent, {
      disableClose: true
    });

    dialogRef.afterClosed().subscribe( (data:Product | undefined) => {
      if(data){
        this.rowData = [data,...this.rowData];
      }
    })
  }

  colDefs: ColDef[] = [
    {
      headerName: '',
      checkboxSelection: true,
      headerCheckboxSelection: true,
      maxWidth: 50,
      flex: 0,
      sortable: false,
      filter: false,
      resizable: false
    },
    { field: "title" },
    { field: "category" },
    {
      field: "price",
      valueFormatter: (params) => {
        return formatCurrency(params.value, 'en-US', '₹', 'INR', '1.0-0');
      }
    },
    { field: "stock" },
    { field: "status" },
    { field: "rating" },
    { field: "actions" }
  ];


  defaultColDef: ColDef = {
    flex: 1,
  }


}

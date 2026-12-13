
import { Component, inject, OnInit } from '@angular/core';
import { ProductServiceService } from '../../../shared-services/product-services/product-service.service';
import type { ColDef, GridApi, GridReadyEvent } from 'ag-grid-community';
import { Product } from '../../../models/product.model';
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
  rowData: Product[] = [];

  public paginationPageSize = 9;

  private dialog = inject(MatDialog);

  constructor(private service: ProductServiceService) { }

  ngOnInit(): void {

    // Get categories
    this.service.getCategory().subscribe((data: any) => {
      this.categoryList = data;
    });

    // Listen for product list changes
    this.service.products$.subscribe((products: Product[]) => {

      this.productList = products;
      this.rowData = products;

    });

    // Fetch products through service
    this.service.loadProducts();



  }

  gridApi!: GridApi;

  onGridReady(params: GridReadyEvent) {
    this.gridApi = params.api;
  }

  openDialog() {

    this.dialog.open(ProductDetailDialogComponent, {
      disableClose: true
    });

  }

  filterChange(category: string) {
    if (category === 'allcategory') {
      this.gridApi.setFilterModel(null);
      return;
    }

    this.gridApi.setFilterModel({
      category: {
        filterType: 'text',
        type: 'equals',
        filter: category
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
    {
      field: "category",
      headerName: 'Category',
      filter: 'agTextColumnFilter'
    },
    {
      field: "price",
      valueFormatter: (params) => `$${params.value?.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      })}`
    },
    { field: "stock" },
    { field: "status" },
    { field: "rating" },
    { field: "actions" }
  ];

  defaultColDef: ColDef = {
    flex: 1
  };

}

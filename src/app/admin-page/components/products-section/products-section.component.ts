
import { Component, inject, OnInit } from '@angular/core';
import { ProductServiceService } from '../../../shared-services/product-services/product-service.service';
import type { ColDef, GridApi, GridReadyEvent } from 'ag-grid-community';
import 'ag-grid-enterprise';
import { Product } from '../../../models/product.model';
import { ProductDetailDialogComponent } from '../product-detail-dialog/product-detail-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-products-section',
  templateUrl: './products-section.component.html',
  styleUrl: './products-section.component.scss'
})
export class ProductsSectionComponent implements OnInit {

  categoryList = [];
  productList: Product[] = [];
  rowData: Product[] = [];

  searchValue = new FormControl('');
  public paginationPageSize = 9;

  constructor(
    private service: ProductServiceService,
    private dialog: MatDialog
  ) { }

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

    //search bar handling
    this.searchValue.valueChanges.subscribe((value) => {

      if (!this.gridApi) return;

      const currentFilters = this.gridApi.getFilterModel();

      if (value) {
        currentFilters['title'] = {
          filterType: 'text',
          type: 'contains',
          filter: value
        };
      } else {
        delete currentFilters['title'];
      }

      this.gridApi.setFilterModel(currentFilters);

    });

  }

  gridApi!: GridApi;

  onGridReady(event: GridReadyEvent) {
    this.gridApi = event.api;
  }

  //cell clicked btn
  onCellClicked(event: any): void {
    const action = event.event?.target?.closest('button')?.getAttribute('data-action');
    if (!action) return;

    if (action === 'edit') {
      this.openDialog(event.data);
    } else if (action === 'delete') {
      this.service.deleteProduct(event.data.id)
    }
  }


  openDialog(product?: Product) {
    const dialogRef = this.dialog.open(ProductDetailDialogComponent, {
      data: product,
      disableClose: true
    });

    dialogRef.afterClosed().subscribe(result => {
      if (!result) return;

      if (product) {
        this.service.updateProduct(result);
      }
    })
  }

  toggleSelectedStatus() {
    if (!this.gridApi) return;

    const selectedRows: Product[] = this.gridApi.getSelectedRows();
    if (selectedRows.length === 0) return;

    const selectedIds = new Set(selectedRows.map(row => row.id));

    // Flip status between 'Active' and 'Inactive'
    const updatedList = this.productList.map(product => {
      if (selectedIds.has(product.id)) {
        const currentStatus = product.status || 'Active';
        const nextStatus = currentStatus === 'Active' ? 'Inactive' : 'Active';
        return { ...product, status: nextStatus };
      }
      return product;
    });

    this.service.saveProduct(updatedList);

    // Refresh the status cells immediately while keeping row checkboxes selected
    this.gridApi.refreshCells({ columns: ['status'], force: true });
  }

  deleteSelected() {
    if (!this.gridApi) return;

    const selectedRows = this.gridApi.getSelectedRows();
    if (selectedRows.length === 0) return;
    const selectedId = new Set(selectedRows.map(row => row.id));
    const updatedList = this.productList.filter(p => !selectedId.has(p.id));

    this.service.saveProduct(updatedList);
  }

  round(data:any){
    Math.round(data);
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
      resizable: false,
      pinned: 'left'
    },
    {
      field: 'title',
      headerName: 'Product / Image',
      flex: 4,
      resizable: true,
      filter: 'agSetCloumnFilter',
      cellRenderer: (params: any) => {
        const p = params.data;
        const imgUrl = p?.images?.[0] || 'assets/placeholder.png';
        const sku = p?.sku || `P-${p?.id}`;
        return `
        <div class="product-cell">
          <img src="${imgUrl}" alt="${p?.title}" />
          <div>
            <span class="title">${p?.title}</span>
            <span class="sku">${sku}</span>
          </div>
        </div>
      `;
      }
    },
    {
      field: 'category',
      headerName: 'Category',
      rowGroup: true,
      hide:true,
      valueFormatter: (params) =>
        params.value ? params.value.charAt(0).toUpperCase() + params.value.slice(1) : ''
    },
    {
      field: 'discountedPrice',
      headerName: 'Price',
      valueFormatter: (params) =>
        params.value != null ? `$${params.value.toLocaleString('en-US')}` : ''
    },
    {
      field: 'stock',
      headerName: 'Stock',
      aggFunc: 'sum',
      cellRenderer: (params: any) => {
        const stock = params.value ?? 0;
        const colorClass = stock === 0 ? 'red' : stock <= 5 ? 'amber' : 'green';
        return `<span class="pill-badge ${colorClass}">${stock} units</span>`;
      }
    },
    {
      field: 'status',
      headerName: 'Status',
      cellRenderer: (params: any) => {
        const status = params.value || 'Active';
        const colorClass = status.toLowerCase() === 'active' ? 'green' : 'red';
        return `<span class="pill-badge ${colorClass}">${status}</span>`;
      }
    },
    {
      field: 'rating',
      headerName: 'Rating',
      aggFunc: 'avg',
      cellRenderer: (params: any) => `★ ${params.value ?? 0}`
    },
    {
      field: 'actions',
      headerName: 'Actions',
      sortable: false,
      filter: false,
      pinned: 'right',
      maxWidth: 90,
      cellRenderer: () => `
      <div class="action-btns">
        <button type="button" data-action="edit" title="Edit">✎</button>
        <button type="button" data-action="delete" title="Delete">×</button>
      </div>
    `
    }
  ];


  defaultColDef: ColDef = {
    flex: 1,
    minWidth: 150,
    resizable: true,
    sortable: true,
    filter: 'agSetCloumnFilter'
  };


  filterChange(category: string) {

    const currentFilters = this.gridApi.getFilterModel();

    if (category === 'allcategory') {
      delete currentFilters['category'];
    } else {
      currentFilters['category'] = {
        filterType: 'text',
        type: 'equals',
        filter: category
      };
    }

    this.gridApi.setFilterModel(currentFilters);

  }

}

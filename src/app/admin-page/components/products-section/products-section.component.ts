import { Component, OnInit } from '@angular/core';
import { ProductServiceService } from '../../../shared-services/product-services/product-service.service';
import type { ColDef, ColumnApi, GridApi, GridReadyEvent, SideBarDef } from 'ag-grid-community';
import 'ag-grid-enterprise';
import { Product } from '../../../models/product.model';
import { ProductDetailDialogComponent } from '../product-detail-dialog/product-detail-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { FormControl } from '@angular/forms';
import { SHOPSPHERE_EXCEL_STYLES } from '../../../helper/ag-grid-excel-styles';

@Component({
  selector: 'app-products-section',
  templateUrl: './products-section.component.html',
  styleUrl: './products-section.component.scss'
})
export class ProductsSectionComponent implements OnInit {

  categoryList = [];
  productList: Product[] = [];
  rowData: Product[] = [];
  private gridStateKey = 'gridState';
  excelStyles = SHOPSPHERE_EXCEL_STYLES;

  searchValue = new FormControl('');
  public paginationPageSize = 8;

  gridApi!: GridApi;
  columnApi!: ColumnApi;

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

      if (this.gridApi) {
        this.gridApi.refreshClientSideRowModel('aggregate');
      }
    });

    // Fetch products through service
    this.service.loadProducts();

    // Search bar handling synced with agSetColumnFilter
    this.searchValue.valueChanges.subscribe((value) => {
      if (!this.gridApi) return;

      const currentFilters = this.gridApi.getFilterModel();
      const searchTerm = value?.trim().toLowerCase();

      if (searchTerm) {
        const matchingTitles = this.productList
          .filter(p => p.title?.toLowerCase().includes(searchTerm))
          .map(p => p.title);

        currentFilters['title'] = {
          filterType: 'set',
          values: matchingTitles
        };
      } else {
        delete currentFilters['title'];
      }

      this.gridApi.setFilterModel(currentFilters);
    });

  }

  onGridReady(event: GridReadyEvent) {
    this.gridApi = event.api;
    this.columnApi = event.columnApi;

    const savedState = localStorage.getItem(this.gridStateKey);
    if (savedState) {
      this.columnApi.applyColumnState({
        state: JSON.parse(savedState),
        applyOrder: true
      });
    }
  }

  saveGridState(): void {
    if (!this.columnApi) return;
    const columnState = this.columnApi.getColumnState();
    localStorage.setItem(this.gridStateKey, JSON.stringify(columnState));
  }

  // Cell clicked button actions
  onCellClicked(event: any): void {
    const action = event.event?.target?.closest('button')?.getAttribute('data-action');
    if (!action) return;

    if (action === 'edit') {
      this.openDialog(event.data);
    } else if (action === 'delete') {
      this.service.deleteProduct(event.data.id);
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
    });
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

    // Refresh the status cells and group aggregations immediately
    this.gridApi.refreshClientSideRowModel('aggregate');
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

  public sideBar: SideBarDef | string | string[] | boolean | null = {
    toolPanels: [
      {
        id: 'columns',
        labelDefault: 'Columns',
        labelKey: 'columns',
        iconKey: 'columns',
        toolPanel: 'agColumnsToolPanel',
        toolPanelParams: {
          suppressRowGroups: true,
          suppressValues: true,
          suppressPivots: true,
          suppressPivotMode: true,
          suppressColumnFilter: false,
          suppressColumnSelectAll: false
        }
      },
      {
        id: 'filters',
        labelDefault: 'Filters',
        labelKey: 'filters',
        iconKey: 'filter',
        toolPanel: 'agFiltersToolPanel'
      }
    ],
    defaultToolPanel: ''
  };

  defaultExcelExportParams = {
    fileName: 'ShopSphere-Products.xlsx',
    sheetName: 'Products',
    columnKeys: ['title', 'category', 'discountedPrice', 'stock', 'status', 'rating'],
    processCellCallback: (params: any) => {
      if (params.column.getColId() === 'title') {
        return params.node?.data?.title ?? '';
      }
      if (params.column.getColId() === 'rating') {
        return Number(params.value ?? 0).toFixed(2);
      }
      return params.value;
    }
  };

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
      pinned: 'left',
      suppressColumnsToolPanel: true,
    },
    {
      field: 'title',
      headerName: 'Product / Image',
      flex: 4,
      resizable: true,
      maxWidth: 200,
      suppressColumnsToolPanel: false,
      filter: 'agSetColumnFilter',
      cellRenderer: (params: any) => {
        if (params.node?.group || !params.data) {
          return `
          <div class="product-cell">
            <div>
              <span class="title">Product Title</span>
              <span class="sku">Image</span>
            </div>
          </div>
        `;
        }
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
      filter: 'agSetColumnFilter',
      enableRowGroup: true,
      minWidth: 80,
      valueFormatter: (params) =>
        params.value ? params.value.charAt(0).toUpperCase() + params.value.slice(1) : ''
    },
    {
      field: 'discountedPrice',
      headerName: 'Price',
      aggFunc: 'sum',
      minWidth: 80,
      valueFormatter: (params) =>
        params.value != null ? `$${params.value.toLocaleString('en-US')}` : ''
    },
    {
      field: 'stock',
      headerName: 'Stock',
      aggFunc: 'sum',
      minWidth: 80,
      cellRenderer: (params: any) => {
        const stock = params.value ?? 0;
        const colorClass = stock === 0 ? 'red' : stock <= 5 ? 'amber' : 'green';
        return `<span class="pill-badge ${colorClass}">${stock} units</span>`;
      }
    },
    {
      field: 'status',
      headerName: 'Status',
      enableRowGroup: true,
      minWidth: 80,
      aggFunc: (params) => {
        if (!params.values || params.values.length === 0) return 'Active';
        const allInactive = params.values.every(
          (val: string) => (val || 'Active').toLowerCase() === 'inactive'
        );
        return allInactive ? 'Inactive' : 'Active';
      },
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
      minWidth: 80,
      cellRenderer: (params: any) => {
        if (params.value == null) return '';
        return `★ ${Number(params.value).toFixed(2)}`;
      }
    },
    {
      field: 'actions',
      headerName: 'Actions',
      sortable: false,
      filter: false,
      pinned: 'right',
      suppressColumnsToolPanel: true,
      maxWidth: 100,
      cellRenderer: (params: any) => {
        const isGrouped = params.columnApi?.getRowGroupColumns()?.length > 0;
        if (isGrouped || params.node?.group) return '';

        return `
        <div class="action-btns">
          <button type="button" data-action="edit" title="Edit">✎</button>
          <button type="button" data-action="delete" title="Delete">×</button>
        </div>`;
      }
    }
  ];

  defaultColDef: ColDef = {
    flex: 1,
    resizable: true,
    sortable: true,
    filter: 'agSetColumnFilter'
  };

  // Category dropdown filter synced with agSetColumnFilter
  filterChange(category: string) {
    if (!this.gridApi) return;

    const currentFilters = this.gridApi.getFilterModel();

    if (category === 'allcategory') {
      delete currentFilters['category'];
    } else {
      currentFilters['category'] = {
        filterType: 'set',
        values: [category]
      };
    }

    this.gridApi.setFilterModel(currentFilters);
  }

}

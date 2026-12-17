import { Component, OnInit } from '@angular/core';
import {
  ColDef,
  ColumnApi,
  GridApi,
  GridReadyEvent,
  IDetailCellRendererParams,
  SideBarDef
} from 'ag-grid-community';
import { CheckoutService } from '../../../shared-services/checkout-services/checkout.service';
import { Order } from '../../../models/order.model';
import { SHOPSPHERE_EXCEL_STYLES } from '../../../helper/ag-grid-excel-styles';

@Component({
  selector: 'app-orders-section',
  templateUrl: './order-section.component.html',
  styleUrl: './order-section.component.scss'
})
export class OrderSectionComponent implements OnInit {
  rowData: Order[] = [];
  public paginationPageSize = 4;
  gridApi!: GridApi;
  columnApi!: ColumnApi;
  private gridStateKey = 'shopsphere_orders_grid_state';
  excelStyles = SHOPSPHERE_EXCEL_STYLES;

  // Expandable sub-grid showing ordered products inside each order
  detailCellRendererParams: IDetailCellRendererParams = {
    detailGridOptions: {
      columnDefs: [
        { field: 'title', headerName: 'Product', flex: 2 },
        {
          field: 'category',
          headerName: 'Category',
          flex: 1,
          valueFormatter: (p: any) =>
            p.value ? p.value.charAt(0).toUpperCase() + p.value.slice(1) : ''
        },
        {
          field: 'price',
          headerName: 'Unit Price',
          flex: 1,
          valueFormatter: (p: any) =>
            p.value != null
              ? `$${Number(p.value).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
              : ''
        },
        { field: 'quantity', headerName: 'Qty', flex: 0.7 },
        {
          headerName: 'Subtotal',
          flex: 1,
          valueGetter: (p: any) => (Number(p.data?.price) || 0) * (Number(p.data?.quantity) || 1),
          valueFormatter: (p: any) =>
            `$${Number(p.value).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
        }
      ],
      defaultColDef: {
        resizable: true,
        sortable: true
      }
    },
    getDetailRowData: (params: any) => {
      params.successCallback(params.data?.products || []);
    }
  } as IDetailCellRendererParams;

  // Collapsible right-hand Side Bar matching ProductsSectionComponent
  sideBar: SideBarDef = {
    toolPanels: [
      {
        id: 'columns',
        labelDefault: 'Columns',
        labelKey: 'columns',
        iconKey: 'columns',
        toolPanel: 'agColumnsToolPanel',
        toolPanelParams: {
          suppressRowGroups: false,
          suppressValues: true,
          suppressPivots: true,
          suppressPivotMode: true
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

  autoGroupColumnDef: ColDef = {
    headerName: 'Group',
    minWidth: 180
  };

  colDefs: ColDef<Order>[] = [
    {
      headerCheckboxSelection: true,
      checkboxSelection: true,
      maxWidth: 50,
      pinned: 'left',
      sortable: false,
      filter: false,
      resizable: false,
      suppressColumnsToolPanel: true
    },
    {
      field: 'orderId',
      headerName: 'Order ID',
      flex: 1.2,
      cellRenderer: 'agGroupCellRenderer' // Enables expand arrow (▸) for Master/Detail
    },
    { field: 'name', headerName: 'Customer', flex: 1 },
    { field: 'items', headerName: 'Items', flex: 0.7, aggFunc: 'sum' },
    {
      field: 'total',
      headerName: 'Total',
      flex: 1,
      aggFunc: 'sum',
      valueFormatter: (params) =>
        params.value != null
          ? `$${Number(params.value).toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          })}`
          : ''
    },
    {
      field: 'payment',
      headerName: 'Payment',
      flex: 1,
      enableRowGroup: true,
      filter: 'agSetColumnFilter'
    },
    {
      field: 'status',
      headerName: 'Status',
      flex: 1,
      minWidth: 90,
      enableRowGroup: true,
      filter: 'agSetColumnFilter',
      cellRenderer: (params: any) => {
        if (params.node?.group || !params.data) return '';

        const styles: Record<string, { bg: string; color: string }> = {
          Processing: { bg: '#fff8e1', color: '#b28704' },
          Shipped: { bg: '#e3f2fd', color: '#1565c0' },
          Delivered: { bg: '#e8f5e9', color: '#1e7e34' },
          Cancelled: { bg: '#ffebee', color: '#c62828' }
        };
        const { bg, color } = styles[params.value] || {
          bg: '#f5f5f5',
          color: '#616161'
        };
        return `<span style="background:${bg}; color:${color}; padding:4px 12px; border-radius:16px; font-size:12px; font-weight:500;">${params.value}</span>`;
      }
    },
    {
      headerName: 'Action',
      pinned: 'right',
      maxWidth: 100,
      sortable: false,
      filter: false,
      suppressColumnsToolPanel: true,
      cellRenderer: (params: any) => {
        if (params.node?.group || !params.data) return '';
        return `<button style="border:1px solid #d0d5dd; background:#fff; color:#5e35b1; padding:4px 14px; border-radius:8px; cursor:pointer; font-weight:500;">Update</button>`;
      },
      onCellClicked: (params) => {
        if (params.data && !params.node?.group) {
          this.toggleOrderStatus(params.data);
        }
      }
    }
  ];

  defaultExcelExportParams = {
    fileName: 'ShopSphere-Orders.xlsx',
    sheetName: 'Orders',
    // Only exports data columns (automatically skips checkbox & Action)
    columnKeys: ['orderId', 'name', 'items', 'total', 'payment', 'status']
  };

  defaultColDef: ColDef = {
    flex: 1,
    minWidth: 80,
    resizable: true,
    sortable: true,
    filter: true
  };

  constructor(private checkoutService: CheckoutService) { }

  ngOnInit(): void {
    this.checkoutService.orders$.subscribe((orders) => {
      this.rowData = orders;
    });
  }

  onGridReady(event: GridReadyEvent): void {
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
    localStorage.setItem(this.gridStateKey, JSON.stringify(this.columnApi.getColumnState()));
  }

  private getNextStatus(currentStatus: string): string {
    switch (currentStatus) {
      case 'Processing':
        return 'Shipped';
      case 'Shipped':
        return 'Delivered';
      case 'Delivered':
        return 'Cancelled';
      default:
        return 'Processing';
    }
  }

  toggleOrderStatus(order: Order): void {
    this.rowData = this.rowData.map((item) =>
      item.orderId === order.orderId
        ? { ...item, status: this.getNextStatus(item.status) }
        : item
    );

    this.checkoutService.updateOrders(this.rowData);
    this.gridApi?.refreshCells({ columns: ['status'], force: true });
  }

  toggleSelectedStatus(): void {
    if (!this.gridApi) return;

    const selectedRows = this.gridApi.getSelectedRows();
    if (selectedRows.length === 0) return;

    const selectedIds = new Set(selectedRows.map((row) => row.orderId));

    this.rowData = this.rowData.map((order) =>
      selectedIds.has(order.orderId)
        ? { ...order, status: this.getNextStatus(order.status) }
        : order
    );

    this.checkoutService.updateOrders(this.rowData);
    this.gridApi.refreshCells({ columns: ['status'], force: true });
  }
}
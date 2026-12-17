import { Component, OnInit } from '@angular/core';
import { ColDef, GridApi, GridReadyEvent } from 'ag-grid-community';
import { CheckoutService } from '../../../shared-services/checkout-services/checkout.service';
import { Order } from '../../../models/order.model';

@Component({
  selector: 'app-orders-section',
  templateUrl: './order-section.component.html',
  styleUrl: './order-section.component.scss'
})
export class OrderSectionComponent implements OnInit {
  rowData: Order[] = [];
  public paginationPageSize = 4;
  gridApi!: GridApi;

  colDefs: ColDef<Order>[] = [
    {
      headerCheckboxSelection: true,
      checkboxSelection: true,
      maxWidth: 50,
      pinned: 'left'
    },
    { field: 'orderId', headerName: 'Order ID', flex: 1 },
    { field: 'name', headerName: 'Customer', flex: 1 },
    { field: 'items', headerName: 'Items', flex: 0.7 },
    {
      field: 'total',
      headerName: 'Total',
      flex: 1,
      valueFormatter: (params) =>
        `$${params.value?.toLocaleString('en-US', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        })}`
    },
    { field: 'payment', headerName: 'Payment', flex: 1 },
    {
      field: 'status',
      headerName: 'Status',
      flex: 1,
      cellRenderer: (params: any) => {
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
      cellRenderer: () => {
        return `<button style="border:1px solid #d0d5dd; background:#fff; color:#5e35b1; padding:4px 14px; border-radius:8px; cursor:pointer; font-weight:500;">Update</button>`;
      },
      onCellClicked: (params) => {
        if (params.data) {
          this.toggleOrderStatus(params.data);
        }
      }
    }
  ];

  defaultColDef: ColDef = {
    flex: 1,
    minWidth: 150,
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

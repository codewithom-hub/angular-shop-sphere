import { formatCurrency } from '@angular/common';
import { Component } from '@angular/core';
import { ColDef } from 'ag-grid-community';

@Component({
  selector: 'app-order-section',
  templateUrl: './order-section.component.html',
  styleUrl: './order-section.component.scss'
})
export class OrderSectionComponent {

  constructor() {}

  rowData = []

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
      { field: "orderId" },
      { field: "customer" },
      { field: "items" },
      {
        field: "total",
        valueFormatter: (params) => {
          return formatCurrency(params.value, 'en-US', '₹', 'INR', '1.0-0');
        }
      },
      { field: "payment" },
      { field: "status" },
      { field: "actions" }
    ];
  
  
    defaultColDef: ColDef = {
      flex: 1,
    }

}

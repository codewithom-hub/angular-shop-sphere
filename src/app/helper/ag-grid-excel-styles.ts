import type { ExcelStyle } from 'ag-grid-community';

export const SHOPSPHERE_EXCEL_STYLES: ExcelStyle[] = [
  {
    id: 'header',
    alignment: { vertical: 'Center', horizontal: 'Left' },
    interior: {
      color: '#7c3aed',
      pattern: 'Solid'
    },
    font: {
      bold: true,
      color: '#ffffff',
      size: 11
    },
    borders: {
      borderBottom: { color: '#5b21b6', lineStyle: 'Continuous', weight: 2 }
    }
  },
  {
    id: 'cell',
    alignment: { vertical: 'Center' },
    borders: {
      borderBottom: { color: '#e2e8f0', lineStyle: 'Continuous', weight: 1 },
      borderRight: { color: '#e2e8f0', lineStyle: 'Continuous', weight: 1 }
    }
  },
  {
    id: 'currencyCell',
    numberFormat: {
      format: '$#,##0.00'
    }
  }
];
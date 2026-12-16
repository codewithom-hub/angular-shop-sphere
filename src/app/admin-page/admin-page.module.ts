import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminPageComponent } from './components/admin-page/admin-page.component';
import { AdminRoutingModule } from './admin-routing.module';
import { OverviewSectionComponent } from './components/overview-section/overview-section.component';
import { ProductsSectionComponent } from './components/products-section/products-section.component';
import { OrderSectionComponent } from './components/order-section/order-section.component';
import { SettingSectionComponent } from './components/setting-section/setting-section.component';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { AllSectionComponent } from './components/all-section/all-section.component';
import { MatButtonModule } from '@angular/material/button';
import { MatFormField, MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { AgGridModule } from 'ag-grid-angular';
import {MatDividerModule} from '@angular/material/divider';
import { ProductDetailDialogComponent } from './components/product-detail-dialog/product-detail-dialog.component';
import { MatDialogModule } from '@angular/material/dialog';
import { ReactiveFormsModule } from '@angular/forms';
import { MatSnackBarModule } from '@angular/material/snack-bar';


@NgModule({
  declarations: [
    AdminPageComponent,
    OverviewSectionComponent,
    ProductsSectionComponent,
    OrderSectionComponent,
    SettingSectionComponent,
    AllSectionComponent,
    ProductDetailDialogComponent
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    MatIconModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    AgGridModule,
    MatDialogModule,
    ReactiveFormsModule,
    MatDividerModule,
    MatSnackBarModule
  ],
  exports: [
    AdminPageComponent
  ]
})
export class AdminPageModule { }

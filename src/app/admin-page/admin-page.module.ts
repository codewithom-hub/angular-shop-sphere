import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { AgGridModule } from 'ag-grid-angular';

import { AdminRoutingModule } from './admin-routing.module';
import * as Barrel from "@admin"


@NgModule({
  declarations: [
    Barrel.AdminPageComponent,
    Barrel.AllSectionComponent,
    Barrel.OrderSectionComponent,
    Barrel.OverviewSectionComponent,
    Barrel.ProductDetailDialogComponent,
    Barrel.ProductsSectionComponent,
    Barrel.SettingSectionComponent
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
    Barrel.AdminPageComponent
  ]
})
export class AdminPageModule { }

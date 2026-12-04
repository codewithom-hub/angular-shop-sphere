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



@NgModule({
  declarations: [
    AdminPageComponent,
    OverviewSectionComponent,
    ProductsSectionComponent,
    OrderSectionComponent,
    SettingSectionComponent,
    AllSectionComponent
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    MatIconModule,
    MatButtonModule
  ],
  exports: [
    AdminPageComponent
  ]
})
export class AdminPageModule { }

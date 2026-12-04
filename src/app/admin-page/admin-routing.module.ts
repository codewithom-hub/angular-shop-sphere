import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { AdminPageComponent } from './components/admin-page/admin-page.component';
import { ProductsSectionComponent } from './components/products-section/products-section.component';
import { OrderSectionComponent } from './components/order-section/order-section.component';
import { SettingSectionComponent } from './components/setting-section/setting-section.component';
import { OverviewSectionComponent } from './components/overview-section/overview-section.component';
import { AllSectionComponent } from './components/all-section/all-section.component';

const routes:Routes = [
  {
    path: '',
    component: AdminPageComponent,
    children: [
      { path: '', redirectTo: 'all-sections', pathMatch: 'full'},
      { path: 'all-sections', component: AllSectionComponent},
      { path: 'overview', component: OverviewSectionComponent },
      { path: 'products', component: ProductsSectionComponent },
      { path: 'orders', component: OrderSectionComponent },
      { path: 'settings', component: SettingSectionComponent }
    ]
  }
]

@NgModule({
  declarations: [],
  imports: [
    RouterModule.forChild(routes)
  ],
  exports: [
    RouterModule
  ]
})
export class AdminRoutingModule { }

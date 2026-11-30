import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductPageComponent } from './components/product-page/product-page.component';
import { ProductRoutingModule } from './product-routing.module';
import { HomePageComponent } from '../home-page/components/home-page/home-page.component';



@NgModule({
  declarations: [
    ProductPageComponent
  ],
  imports: [
    CommonModule,
    ProductRoutingModule
  ],
  exports: [
    ProductPageComponent
  ]
})
export class ProductPageModule { }

import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomePageComponent } from './home-page/components/home-page/home-page.component';
import { ProductPageComponent } from './product-page/components/product-page/product-page.component';
import { AdminPageComponent } from './admin-page/components/admin-page/admin-page.component';
import { WishlistPageComponent } from './wishlist-page/components/wishlist-page/wishlist-page.component';
import { BagPageComponent } from './bag-page/components/bag-page/bag-page.component';

const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./home-page/home-page.module').then(m => m.HomePageModule)
  },
  {
    path:'product',
    loadChildren: () => import('./product-page/product-page.module').then(m => m.ProductPageModule)
  },
  {
    path: 'admin',
    loadChildren: () => import('./admin-page/admin-page.module').then(m => m.AdminPageModule)
  },
  {
    path: 'wishlist',
    loadChildren: () => import('./wishlist-page/wishlist-page.module').then(m => m.WishlistPageModule)
  },
  {
    path: 'bag',
    loadChildren: () => import('./bag-page/bag-page.module').then(m => m.BagPageModule)
  },
  {
    path: 'checkout',
    loadChildren: () => import('./checkout-page/checkout-page.module').then(m => m.CheckoutPageModule)
  },
  {
    path: '**',
    loadChildren: () => import('./not-found-page/not-found-page.module').then(m => m.NotFoundPageModule)
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

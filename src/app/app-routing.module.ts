import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomePageComponent } from './home-page/components/home-page/home-page.component';
import { ProductPageComponent } from './product-page/components/product-page/product-page.component';
import { AdminPageComponent } from './admin-page/components/admin-page/admin-page.component';
import { WishlistPageComponent } from './wishlist-page/components/wishlist-page/wishlist-page.component';
import { BagPageComponent } from './bag-page/components/bag-page/bag-page.component';
import { adminGuard } from './guards/admin.guard';

const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./home-page/home-page.module').then(m => m.HomePageModule),
    data: { animation: 'HomePage' }
  },
  {
    path:'product',
    loadChildren: () => import('./product-page/product-page.module').then(m => m.ProductPageModule),
    data: { animation: 'ProductsPage' }
  },
  {
    path: 'admin',
    canActivate: [adminGuard],
    loadChildren: () => import('./admin-page/admin-page.module').then(m => m.AdminPageModule),
    data: { animation: 'AdminPage' }
  },
  {
    path: 'wishlist',
    loadChildren: () => import('./wishlist-page/wishlist-page.module').then(m => m.WishlistPageModule),
    data: { animation: 'WishlistPage' }
  },
  {
    path: 'bag',
    loadChildren: () => import('./bag-page/bag-page.module').then(m => m.BagPageModule),
    data: { animation: 'BagPage' }
  },
  {
    path: 'checkout',
    loadChildren: () => import('./checkout-page/checkout-page.module').then(m => m.CheckoutPageModule),
    data: { animation: 'CheckoutPage' }
  },
  {
    path: '**',
    loadChildren: () => import('./not-found-page/not-found-page.module').then(m => m.NotFoundPageModule),
    data: { animation: 'NotFoundPage' }
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes,{
    scrollPositionRestoration: 'enabled'
  })
],
  exports: [RouterModule]
})
export class AppRoutingModule { }

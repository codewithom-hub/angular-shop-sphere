import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { WishlistPageComponent } from './components/wishlist-page/wishlist-page.component';

const routes:Routes=[
  {
    path: '',
    pathMatch: 'full',
    component: WishlistPageComponent
  }
]

@NgModule({
  declarations: [],
  imports: [
    RouterModule.forChild(routes)
  ]
})
export class WishlistRoutingModule { }

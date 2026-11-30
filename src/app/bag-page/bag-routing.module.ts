import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { BagPageComponent } from './components/bag-page/bag-page.component';

const routes:Routes =[
  {
    path: '',
    pathMatch: 'full',
    component: BagPageComponent
  }
]

@NgModule({
  declarations: [],
  imports: [
    RouterModule.forChild(routes)
  ]
})
export class BagRoutingModule { }

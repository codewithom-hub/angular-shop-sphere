import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BagRoutingModule } from './bag-routing.module';
import { BagPageComponent } from './components/bag-page/bag-page.component';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';



@NgModule({
  declarations: [
    BagPageComponent
  ],
  imports: [
    CommonModule,
    BagRoutingModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    FormsModule,
    ReactiveFormsModule
  ],
  exports: [
    BagPageComponent
  ]
})
export class BagPageModule { }

import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ProductServiceService } from '../../../shared-services/product-services/product-service.service';

@Component({
  selector: 'app-home-page',
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss'
})
export class HomePageComponent {

  

  constructor(private routes:Router){}

  private productData = inject(ProductServiceService)


  //navigate method
  goToProduct(){
    this.routes.navigate(['product'])
  }

}

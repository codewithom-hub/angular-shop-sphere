import { Component, OnInit } from '@angular/core';
import { BagService } from '../../../shared-services/bag-services/bag.service';
import { Bag } from '../../../models/bag.model';

@Component({
  selector: 'app-bag-page',
  templateUrl: './bag-page.component.html',
  styleUrl: './bag-page.component.scss'
})
export class BagPageComponent implements OnInit {

  bagData: Bag[] = []
  constructor(private bagService: BagService){}

  ngOnInit(): void {
    this.bagData = this.bagService.bagList
  }



  removeItem(product:any){
    this.bagService.removeFromBag(product)
  }

  addQuantity(product:any){
    this.bagService.addToBag(product)
  }

  removeQuantity(product:any){
    
  }
}

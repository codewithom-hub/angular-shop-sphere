import { Injectable } from '@angular/core';
import { Product } from '../../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class BagService {

  bagList:Product[] = []

  constructor() { }

  addToBag(product:any){
    this.bagList.push(product);
    console.log(this.bagList)
  }


}

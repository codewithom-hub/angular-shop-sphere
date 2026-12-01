import { Injectable } from '@angular/core';
import { Bag } from '../../models/bag.model';

@Injectable({
  providedIn: 'root'
})
export class BagService {

  bagList: Bag[] = []

  constructor() { }

  addToBag(product: any) {

    const isAdded = this.bagList.find(
      item => item.id === product.id
    );

    if (isAdded) {
      isAdded.quantity++;
    } else {
      this.bagList.push({
        ...product,
        quantity: 1
      });
    }
  }
}

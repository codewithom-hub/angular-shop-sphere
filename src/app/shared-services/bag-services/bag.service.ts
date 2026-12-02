import { Injectable } from '@angular/core';
import { Bag } from '../../models/bag.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BagService {

  bagList: Bag[] = []

  constructor() { }
  private bagCountSubject  = new BehaviorSubject<number>(0)
  bagCount$ = this.bagCountSubject.asObservable()

  //add item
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

    this.updateCount();
  }

  //remove item
  removeFromBag(product: any){
    const index = this.bagList.findIndex(
      item => item.id === product.id
    )

    if (index !== -1) {
      this.bagList.splice(index, 1);
      this.updateCount(); 
    }
  }

  removeItemQuantity(product: any){
    const index = this.bagList.findIndex(
      item => item.id === product.id
    )

    
  }

  //update count
  private updateCount(): void{
    this.bagCountSubject.next(this.bagList.length)
  }
}

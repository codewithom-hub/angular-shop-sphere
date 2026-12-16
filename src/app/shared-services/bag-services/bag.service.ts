import { Injectable } from '@angular/core';
import { Bag } from '../../models/bag.model';
import { BehaviorSubject } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class BagService {

  bagList: Bag[] = []

  constructor(private _snackBar: MatSnackBar) {
    const savedData = localStorage.getItem('my_bag');
    if (savedData) {
      this.bagList = JSON.parse(savedData);
      this.updateCount();
      this.updateSubtotal();
    }
  }
  private bagCountSubject = new BehaviorSubject<number>(0)
  bagCount$ = this.bagCountSubject.asObservable()

  private subtotalSubject = new BehaviorSubject<number>(0)
  subTotal$ = this.subtotalSubject.asObservable()

  //add item
  addToBag(product: any) {
    const availableStock = product.stock ?? 0;

    if( availableStock <=0){
      this.openBagSnackBar('Out of stock');
      return;
    }


    const isAdded = this.bagList.find(
      item => item.id === product.id
    );

    if (isAdded) {
      if(isAdded.quantity >= availableStock){
        this.openBagSnackBar(`Only ${availableStock} left in stock, it is already in BAG`, true);
        return;
      }
      isAdded.quantity++;
    } else {
      this.bagList.push({
        ...product,
        quantity: 1
      });
    }

    this.updateCount();
    this.updateSubtotal();
    this.openBagSnackBar('Added to BAG')

  }


  openBagSnackBar(msg:string, isWarning: boolean = false) {
    this._snackBar.open(msg,'',{
      duration: 300,
      horizontalPosition: 'center',
      verticalPosition: 'top',
      panelClass: isWarning ? ['shopsphere-snackbar', 'snackbar-warn'] : ['shopsphere-snackbar']
    });
  }


  //remove item
  removeFromBag(product: any) {
    const index = this.bagList.findIndex(
      item => item.id === product.id
    )

    if (index !== -1) {
      this.bagList.splice(index, 1);
      this.updateCount();
      this.updateSubtotal();
    }
  }

  //update count
  private updateCount(): void {
    this.bagCountSubject.next(this.bagList.reduce((sum, item) => sum + Number(item.quantity), 0))
    localStorage.setItem('my_bag', JSON.stringify(this.bagList));
  }

  updateSubtotal(): void {
    //subtotal of products
    this.subtotalSubject.next(this.bagList.reduce((sum, item) => sum + Number(item.price * item.quantity || 0), 0));
  }

  clearBag() {
    this.bagList = [];
    this.bagCountSubject.next(0);
    localStorage.removeItem('my_bag');

  }
}

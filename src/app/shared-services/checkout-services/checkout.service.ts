import { Injectable } from '@angular/core';
import { Bag } from '../../models/bag.model';
import { Order } from '../../models/order.model';

@Injectable({
  providedIn: 'root'
})
export class CheckoutService {

  orderProductList:Bag[] = []
  orderDetailList: Order[] = [] 
  discountPrice: number = 0
  finalPrice: number = 0

  constructor() { }

  orderDetail(product:any, discountPrice:any, finalPrice:any){
    this.orderProductList = [...product];
    this.discountPrice = discountPrice;
    this.finalPrice = finalPrice;
  }

  placeOrderDetail(orderValue:any){
    this.orderDetailList.unshift({...orderValue})
  }
}

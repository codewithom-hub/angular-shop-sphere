import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Bag } from '../../models/bag.model';
import { Order } from '../../models/order.model';
import { ProductServiceService } from '../product-services/product-service.service';

@Injectable({
  providedIn: 'root'
})
export class CheckoutService {

  orderProductList: Bag[] = [];
  discountPrice: number = 0;
  finalPrice: number = 0;
  latestOrder: Order | null = null;

  private storageKey = 'shopsphere_orders';

  private initialOrders: Order[] = [
    {
      orderId: 'ORD-2408001',
      name: 'Ava Wilson',
      email: 'ava@example.com',
      phone: '9876543210',
      address: '12 Main St',
      city: 'Mumbai',
      pinCode: '400001',
      delivery: 'Express',
      payment: 'UPI',
      items: 1,
      total: 8200.79,
      status: 'Shipped',
      products: []
    },
    {
      orderId: 'ORD-2408000',
      name: 'Noah Martin',
      email: 'noah@example.com',
      phone: '9876543211',
      address: '45 Park Ave',
      city: 'Pune',
      pinCode: '411001',
      delivery: 'Standard',
      payment: 'Card',
      items: 1,
      total: 30917.19,
      status: 'Processing',
      products: []
    }
  ];

  private orderDetailSubject = new BehaviorSubject<Order[]>(this.loadOrders());
  orders$ = this.orderDetailSubject.asObservable();
  
  private totalOrderSubject = new BehaviorSubject(0);
  totalOrder$ = this.totalOrderSubject.asObservable();

  private totalRevenueSubject = new BehaviorSubject(0);
  totalRevenue$ = this.totalRevenueSubject.asObservable();

  constructor(private productService: ProductServiceService) {

    const revenue = this.orderDetailSubject.value.reduce((sum, p) => sum + p.total, 0);
    this.totalRevenueSubject.next(revenue);

    const orders = this.orderDetailSubject.value.length;
    this.totalOrderSubject.next(orders);
  }

  private loadOrders(): Order[] {
    const saved = localStorage.getItem(this.storageKey);
    return saved ? JSON.parse(saved) : this.initialOrders;
  }

  orderDetail(product: Bag[], discountPrice: number, finalPrice: number) {
    this.orderProductList = [...product];
    this.discountPrice = discountPrice;
    this.finalPrice = finalPrice;
  }

  placeOrderDetail(formValues: any): Order {
    const totalItems = this.orderProductList.reduce(
      (sum, item) => sum + (item.quantity || 1), 0
    );

    const newOrder: Order = {
      ...formValues,
      orderId: 'ORD-' + Math.floor(1000000 + Math.random() * 9000000),
      items: totalItems,
      total: this.finalPrice,
      status: 'Processing',
      products: [...this.orderProductList]
    };

    this.latestOrder = newOrder;

    const updatedOrders = [newOrder, ...this.orderDetailSubject.value];
    localStorage.setItem(this.storageKey, JSON.stringify(updatedOrders));
    this.orderDetailSubject.next(updatedOrders);

    const stockUpdates = this.orderProductList.map(item => ({
      id: item.id,
      quantity: item.quantity || 1
    }));
    this.productService.decreaseStock(stockUpdates);

    return newOrder;
  }

  updateOrders(updatedOrders: Order[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(updatedOrders));
    this.orderDetailSubject.next(updatedOrders);

    const revenue = updatedOrders.reduce((sum, p) => sum + p.total, 0);
    this.totalRevenueSubject.next(revenue);
    this.totalOrderSubject.next(updatedOrders.length);
  }


  clearOrder() {
    localStorage.removeItem(this.storageKey);
    this.latestOrder = null;
    this.orderDetailSubject.next([...this.initialOrders]);

    const revenue = this.orderDetailSubject.value.reduce((sum, p) => sum + p.total, 0);
    this.totalRevenueSubject.next(revenue);

    const orders = this.orderDetailSubject.value.length;
    this.totalOrderSubject.next(orders);
  }

}

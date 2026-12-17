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
      products: [
        {
          id: 95,
          title: 'Rolex Cellini Date Black Dial',
          category: 'mens-watches',
          price: 8200.79,
          discountedPrice: 8200.79,
          quantity: 1,
        } as unknown as Bag
      ]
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
      products: [
        {
          id: 170,
          title: 'Durango SXT RWD',
          category: 'vehicle',
          price: 30917.19,
          discountedPrice: 30917.19,
          quantity: 1,
        } as unknown as Bag
      ]
    }
  ];

  private orderDetailSubject = new BehaviorSubject<Order[]>(this.loadOrders());
  orders$ = this.orderDetailSubject.asObservable();

  private totalOrderSubject = new BehaviorSubject<number>(0);
  totalOrder$ = this.totalOrderSubject.asObservable();

  private totalRevenueSubject = new BehaviorSubject<number>(0);
  totalRevenue$ = this.totalRevenueSubject.asObservable();

  constructor(private productService: ProductServiceService) {
    this.syncMetrics(this.orderDetailSubject.value);
  }

  private loadOrders(): Order[] {
    const saved = localStorage.getItem(this.storageKey);
    return saved ? JSON.parse(saved) : this.initialOrders;
  }

  private syncMetrics(orders: Order[]): void {
    const revenue = orders
      .filter(o => o.status?.toLowerCase() !== 'cancelled')
      .reduce((sum, p) => sum + (Number(p.total) || 0), 0);

    this.totalRevenueSubject.next(revenue);
    this.totalOrderSubject.next(orders.length);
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
      products: this.orderProductList.map(item => ({ ...item }))
    };

    this.latestOrder = newOrder;

    const updatedOrders = [newOrder, ...this.orderDetailSubject.value];
    this.updateOrders(updatedOrders);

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
    this.syncMetrics(updatedOrders);
  }

  clearOrder() {
    localStorage.removeItem(this.storageKey);
    this.latestOrder = null;
    this.updateOrders([...this.initialOrders]);
  }
}
export type OrderStatus = 'Processing' | 'Shipped' | 'Delivered';

export interface Order {
    orderId: string;
    items: number;
    total: number;
    status: OrderStatus;

    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    pinCode: string;
    delivery: string;
    payment: string;
}
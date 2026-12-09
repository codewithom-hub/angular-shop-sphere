import { Bag } from './bag.model';

export interface Order {
    orderId: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    pinCode: string;
    delivery: string;
    payment: string;
    items: number;          // Total quantity of items
    total: number;          // Final price paid
    status: string;         // e.g., 'Processing', 'Shipped'
    products: Bag[];        // List of ordered products
}

import { Product } from "./product.model";

export interface Bag extends Product {
    quantity : number;
}
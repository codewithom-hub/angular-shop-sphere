import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Product } from '../../models/product.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductServiceService {

  constructor(private http:HttpClient) { }

  getProduct(): Observable<Product[]>{
    return this.http.get<Product[]>('https://dummyjson.com/products?limit=194')
  }

  getCategory(){
    return this.http.get('https://dummyjson.com/products/category-list')
  }
}

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Product } from '../../models/product.model';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductServiceService {

  constructor(
    private http:HttpClient
  ) { }

  private categorySubject = new BehaviorSubject<string>('allcategory');
  category$ = this.categorySubject.asObservable();

  changeCategory(params:any){
    this.categorySubject.next(params)
  }

  resetCategory(){
    this.categorySubject.next('allcategory');
  }

  private searchedProductSubject = new BehaviorSubject<string>('');
  searchedProduct$ = this.searchedProductSubject.asObservable();

  productName(params:any){
    this.searchedProductSubject.next(params);
  }

  getProduct(): Observable<Product[]>{
    return this.http.get<Product[]>('https://dummyjson.com/products?limit=0');
  }

  getCategory(){
    return this.http.get('https://dummyjson.com/products/category-list')
  }
}




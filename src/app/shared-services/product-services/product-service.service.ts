import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Product } from '../../models/product.model';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductServiceService {

  constructor(
    private http: HttpClient
  ) { }

  // category handling
  private categorySubject = new BehaviorSubject<string>('allcategory');
  category$ = this.categorySubject.asObservable();

  changeCategory(params: any) {
    this.categorySubject.next(params)
  }

  resetCategory() {
    this.categorySubject.next('allcategory');
  }

  // search handling
  private searchedProductSubject = new BehaviorSubject<string>('');
  searchedProduct$ = this.searchedProductSubject.asObservable();

  productName(params: any) {
    this.searchedProductSubject.next(params);
  }

  resetName(){
    this.searchedProductSubject.next('')
  }
  // get product data
  private productSubject = new BehaviorSubject<Product[]>([]);
  products$ = this.productSubject.asObservable();

  getProduct(): Product[] {
    return this.productSubject.value;
  }

  // loading
  private loadingSubject = new BehaviorSubject<boolean>(true);
  loading$ = this.loadingSubject.asObservable();

  private productsLoaded = false;

  loadProducts() {

    // Prevent unnecessary API calls
    if (this.productsLoaded) {
      return;
    }

    this.loadingSubject.next(true);

    this.http.get<{ products: Product[] }>(
      'https://dummyjson.com/products?limit=0'
    ).subscribe({

      next: (response) => {
        this.productSubject.next(response.products);
        this.productsLoaded = true;
        this.loadingSubject.next(false);
      },

      error: (error) => {
        console.error(error);
        this.loadingSubject.next(false);
      }

    });
  }

  addProduct(product: Product) {
    const currentProducts = this.productSubject.value;

    this.productSubject.next([
      product,
      ...currentProducts
    ]);
  }

  getCategory() {
    return this.http.get('https://dummyjson.com/products/category-list')
  }
}




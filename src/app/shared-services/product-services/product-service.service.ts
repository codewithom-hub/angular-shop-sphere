import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Product } from '../../models/product.model';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductServiceService {

  private storageKey = 'myProduct'
  private productList: Product[] = [];
  constructor(
    private http: HttpClient
  ) {
    const productData = localStorage.getItem(this.storageKey)
    if (productData) {
      this.productSubject.next(JSON.parse(productData));
      this.productsLoaded = true;
      this.loadingSubject.next(false);
    }
  }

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

  resetName() {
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
        this.productList = this.productSubject.value;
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

    const updatedProducts = this.productSubject.value;
    this.saveProduct(updatedProducts)

  }

  saveProduct(product: any) {
    this.productSubject.next(product);
    localStorage.setItem(this.storageKey, JSON.stringify(this.productSubject.value))
  }

  updateProduct(editedProduct: Product) {
    const updatedList = this.productSubject.value.map(item =>
      item.id === editedProduct.id ? editedProduct : item
    );
    this.saveProduct(updatedList);
  }

  deleteProduct(id: number) {
    const updatedList = this.productSubject.value.filter(item => item.id !== id);
    this.saveProduct(updatedList);
  }


  getCategory() {
    return this.http.get('https://dummyjson.com/products/category-list')
  }

  clearProduct() {
    localStorage.removeItem(this.storageKey);
    this.productSubject.next(this.productList);
    this.loadProducts();
  }

}




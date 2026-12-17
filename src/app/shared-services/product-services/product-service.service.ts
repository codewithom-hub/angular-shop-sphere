import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Product } from '../../models/product.model';
import { BehaviorSubject } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class ProductServiceService {

  private storageKey = 'myProduct';
  private productList: Product[] = [];

  constructor(
    private http: HttpClient
  ) {
    const productData = localStorage.getItem(this.storageKey);
    if (productData) {
      const parsed: Product[] = JSON.parse(productData);
      this.productSubject.next(parsed.map(p => this.normalizeProduct(p)));
      this.productsLoaded = true;
      this.loadingSubject.next(false);
      const totalLength = parsed.filter(p => p.status !== 'Inactive');
      this.activeProductSubject.next(totalLength.length);
    }
  }

  // Helper to ensure every product has a status and computed discountedPrice
  private normalizeProduct(p: Product): Product {
    const discount = p.discountPercentage ?? 0;
    const discountedPrice = Number((p.price - (p.price * discount / 100)).toFixed(2));
    const stock = Math.max(0, Number(p.stock) || 0);

    return {
      ...p,
      stock,
      status: p.status ?? 'Active',
      discountedPrice,
      availabilityStatus:
        stock === 0 ? 'Out of Stock' : stock <= 5 ? 'Low Stock' : 'In Stock'
    };
  }

  // category handling
  private categorySubject = new BehaviorSubject<string>('allcategory');
  category$ = this.categorySubject.asObservable();

  changeCategory(params: any) {
    this.categorySubject.next(params);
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
    this.searchedProductSubject.next('');
  }

  // get product data
  private productSubject = new BehaviorSubject<Product[]>([]);
  products$ = this.productSubject.asObservable();

  getProduct(): Product[] {
    return this.productSubject.value;
  }

  //helper subject
  private activeProductSubject = new BehaviorSubject(0);
  activeSubject$ = this.activeProductSubject.asObservable();

  // loading
  private loadingSubject = new BehaviorSubject<boolean>(true);
  loading$ = this.loadingSubject.asObservable();

  private productsLoaded = false;

  loadProducts() {
    if (this.productsLoaded) {
      return;
    }

    this.loadingSubject.next(true);

    this.http.get<{ products: Product[] }>(
      'https://dummyjson.com/products?limit=0'
    ).subscribe({
      next: (response) => {
        const initializedProducts = response.products.map(p => this.normalizeProduct(p));
        this.productSubject.next(initializedProducts);
        this.productList = initializedProducts;
        this.productsLoaded = true;
        this.loadingSubject.next(false);
        const totalLength = this.productList.filter(p => p.status !== 'Inactive');
      this.activeProductSubject.next(totalLength.length);
      },
      error: (error) => {
        console.error(error);
        this.loadingSubject.next(false);
      }
    });


  }

  addProduct(product: Product) {
    const newProduct = this.normalizeProduct(product);
    const updatedProducts = [newProduct, ...this.productSubject.value];
    this.saveProduct(updatedProducts);
  }

  saveProduct(products: Product[]) {
    const normalizedList = products.map(p => this.normalizeProduct(p));
    this.productSubject.next(normalizedList);
    localStorage.setItem(this.storageKey, JSON.stringify(normalizedList));
    const totalLength = products.filter(p => p.status !== 'Inactive');
    this.activeProductSubject.next(totalLength.length);
  }

  updateProduct(editedProduct: Product) {
    const updatedList = this.productSubject.value.map(item =>
      item.id === editedProduct.id ? this.normalizeProduct(editedProduct) : item
    );
    this.saveProduct(updatedList);
  }

  deleteProduct(id: number) {
    const updatedList = this.productSubject.value.filter(item => item.id !== id);
    this.saveProduct(updatedList);
  }


  // 1. Called when a user places an order
  decreaseStock(orderedItems: { id: number; quantity: number }[]): void {
    const updatedList = this.productSubject.value.map((product) => {
      const match = orderedItems.find((item) => item.id === product.id);
      if (!match) return product;

      const newStock = Math.max(0, (product.stock ?? 0) - match.quantity);
      return {
        ...product,
        stock: newStock,
        availabilityStatus: this.getAvailabilityStatus(newStock)
      };
    });

    this.saveProduct(updatedList);
  }

  // 2. Called when stock is edited directly in AG Grid
  updateProductStock(productId: number, newStock: number): void {
    const validStock = Math.max(0, Number(newStock) || 0);

    const updatedList = this.productSubject.value.map((product) =>
      product.id === productId
        ? {
          ...product,
          stock: validStock,
          availabilityStatus: this.getAvailabilityStatus(validStock)
        }
        : product
    );

    this.saveProduct(updatedList);
  }

  private getAvailabilityStatus(stock: number): string {
    if (stock === 0) return 'Out of Stock';
    if (stock <= 5) return 'Low Stock';
    return 'In Stock';
  }


  getCategory() {
    return this.http.get('https://dummyjson.com/products/category-list');
  }

  clearProduct() {
    localStorage.removeItem(this.storageKey);
    this.productsLoaded = false;
    this.productSubject.next([]);
    this.loadProducts();
  }

}

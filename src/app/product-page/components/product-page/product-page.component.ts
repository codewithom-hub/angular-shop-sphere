import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProductServiceService } from '../../../shared-services/product-services/product-service.service';
import { Product } from '../../../models/product.model';
import { FormBuilder, FormGroup } from '@angular/forms';
import { BagService } from '../../../shared-services/bag-services/bag.service';
import { WishlistService } from '../../../shared-services/wishlist-services/wishlist.service';
import { PageEvent } from '@angular/material/paginator';

@Component({
  selector: 'app-product-page',
  templateUrl: './product-page.component.html',
  styleUrl: './product-page.component.scss'
})
export class ProductPageComponent implements OnInit {

  isLoading = true;
  skeletonItems = Array(10).fill(0);

  productList: Product[] = [];
  categoryList = [];
  value = 0;
  filterForm: FormGroup;
  wishlisted: Boolean = false;
  Math = Math;
  category: string = '';
  isPageSize = 10;
  productTitle: string = '';

  defaultFilters = {
    search: '',
    category: 'allcategory',
    maxPrice: 20000,
    minPrice: 0,
    sortBy: 'popularity'
  };

  pageSize = 10;
  pageIndex = 0;

  constructor(
    private routes: Router,
    private dataService: ProductServiceService,
    private bagService: BagService,
    private wishlistService: WishlistService,
    private fb: FormBuilder
  ) {
    this.filterForm = this.fb.group(this.defaultFilters);
  }

  ngOnInit() {
    this.isLoading = true;

    this.dataService.getProduct().subscribe({
      next: (data: any) => {
        this.productList = data.products;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });

    this.dataService.getCategory().subscribe((data: any) => {
      this.categoryList = data;
    });

    this.dataService.category$.subscribe((selectedCategory: string) => {
      this.filterForm.patchValue({ category: selectedCategory || 'allcategory' });
      this.pageIndex = 0;
    });

    this.dataService.searchedProduct$.subscribe((productName: string) => {
      this.filterForm.patchValue({ search: productName });
      this.pageIndex = 0;
    })
  }

  // Filter form methods
  hasActiveFilters(): boolean {
    const current = this.filterForm.value;
    return (
      current.search?.trim() !== this.defaultFilters.search ||
      current.category !== this.defaultFilters.category ||
      current.maxPrice !== this.defaultFilters.maxPrice ||
      current.minPrice !== this.defaultFilters.minPrice ||
      current.sortBy !== this.defaultFilters.sortBy
    );
  }

  clearFilters() {
    this.filterForm.reset(this.defaultFilters);
    this.dataService.resetCategory();
  }

  // Add to bag methods
  addProduct(product: any) {
    this.bagService.addToBag(product);
  }

  // Wishlist methods
  toggleWishlist(product: any) {
    this.wishlistService.toggleWishlist(product);
    this.wishlistService.isInWishlist(product.id);
  }

  isWishlisted(productId: number): boolean {
    return this.wishlistService.wishlistProductList.some(
      item => item.id === productId
    );
  }

  // Filter product getter
  get filteredProducts(): Product[] {
    const { search, category, maxPrice, minPrice, sortBy } = this.filterForm.value;

    let result = [...this.productList];

    if (search?.trim()) {
      const term = search.toLowerCase();
      result = result.filter(p => p.title.toLowerCase().includes(term));
    }

    if (category !== 'allcategory') {
      result = result.filter(p => p.category === category);
    }

    if (minPrice > 0 || maxPrice < 20000) {
      result = result.filter(p => p.price >= minPrice && p.price <= maxPrice);
    }


    switch (sortBy) {
      case 'low-high': result.sort((a, b) => a.price - b.price); break;
      case 'high-low': result.sort((a, b) => b.price - a.price); break;
      case 'popularity': result.sort((a, b) => b.rating - a.rating); break;
      default: break;
    }

    return result;
  }

  onPageChange(event: PageEvent) {
    this.pageSize = event.pageSize;
    this.isPageSize = event.pageSize;
    this.pageIndex = event.pageIndex;
  }

  scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
}

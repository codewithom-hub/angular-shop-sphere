import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { ProductServiceService } from '../../../shared-services/product-services/product-service.service';
import { Product } from '../../../models/product.model';

@Component({
  selector: 'app-product-detail-dialog',
  templateUrl: './product-detail-dialog.component.html',
  styleUrl: './product-detail-dialog.component.scss'
})
export class ProductDetailDialogComponent implements OnInit {

  categoryList = [];
  productForm: FormGroup;

  imageUrl: string | ArrayBuffer | null = null;
  uploadImage: File | null = null;
  imageError = '';
  isDragging = false;

  constructor(
    private service: ProductServiceService,
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ProductDetailDialogComponent>
  ) {
    this.productForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      category: ['', Validators.required],
      price: [null, [Validators.required, Validators.min(1)]],
      stock: [null, Validators.required],
      discountPercentage: [null, [Validators.required, Validators.min(0), Validators.max(100)]],
      image: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.service.getCategory().subscribe((data: any) => {
      this.categoryList = data;
    })
  }

  onImageSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (file) {
      this.processFile(file, input);
    }
  }


  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = true;
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;
  }

  onDrop(event: DragEvent, fileInput: HTMLInputElement): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;

    const file = event.dataTransfer?.files?.[0];
    if (file) {
      this.processFile(file, fileInput);
    }
  }

  private processFile(file: File, input?: HTMLInputElement): void {
    this.imageError = '';
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    const maxSize = 2 * 1024 * 1024; // 2 MB

    if (!allowedTypes.includes(file.type)) {
      this.imageError = 'Only JPG, PNG, or WEBP images are allowed.';
      if (input) input.value = '';
      return;
    }

    if (file.size > maxSize) {
      this.imageError = 'File size must be under 2 MB.';
      if (input) input.value = '';
      return;
    }

    this.uploadImage = file;
    this.productForm.patchValue({ image: file.name });
    this.productForm.get('image')?.markAsDirty();

    const reader = new FileReader();
    reader.onload = () => {
      this.imageUrl = reader.result;
    };
    reader.readAsDataURL(file);
  }

  removeImage(event: Event, fileInput: HTMLInputElement): void {
    event.stopPropagation(); // Prevents the parent dropzone click from opening the file explorer
    this.uploadImage = null;
    this.imageUrl = null;
    this.imageError = '';
    fileInput.value = '';
    this.productForm.patchValue({ image: '' });
  }

  saveForm() {

    if (this.productForm.invalid || !this.uploadImage) {
      this.productForm.markAllAsTouched();
      return;
    }

    const payload: Product = {
      id: Date.now(),
      ...this.productForm.value,
      thumbnail: this.imageUrl as string,
      images: [this.imageUrl as string],
      imageFile: this.uploadImage!,
      previewUrl: this.imageUrl
    };

    // Add product directly to service
    this.service.addProduct(payload);

    // Close dialog
    this.dialogRef.close();

  }

  cancelForm(): void {
    this.dialogRef.close();
  }
}

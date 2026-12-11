import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, RequiredValidator, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { ProductsSectionComponent } from '../products-section/products-section.component';
import { ProductServiceService } from '../../../shared-services/product-services/product-service.service';

@Component({
  selector: 'app-product-detail-dialog',
  templateUrl: './product-detail-dialog.component.html',
  styleUrl: './product-detail-dialog.component.scss'
})
export class ProductDetailDialogComponent implements OnInit {

  categoryList = [];
  productForm: FormGroup;

  defaultImageUrl = '/products/p101.jpg';
  imageUrl: string | ArrayBuffer | null = this.defaultImageUrl;
  uploadImage: File | null = null;
  imageError = '';

  constructor(
    private service: ProductServiceService,
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ProductDetailDialogComponent>
  ) {
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      category: ['', Validators.required],
      price: [null, [Validators.required, Validators.min(1)]],
      stock: [null, Validators.required],
      discount: [null, Validators.required],
      image: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.service.getCategory().subscribe((data: any) => {
      this.categoryList = data;
    })
  }

  onImageSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0]

    if (!file) {
      return;
    }

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    const maxSize = 2 * 1024 * 1024;

    if (!allowedTypes.includes(file.type)) {
      input.value = '';
      return;
    }

    if (file.size > maxSize) {
      input.value = '';
      return;
    }

    this.uploadImage = file;
    this.productForm.patchValue({ image: file.name });
    this.productForm.get('image')?.markAsDirty();

    // Update the live preview box
    const reader = new FileReader();
    reader.onload = () => {
      this.imageUrl = reader.result;
    };
    reader.readAsDataURL(file);

  }

  removeImage(fileInput: HTMLInputElement): void {
    this.uploadImage = null;
    this.imageUrl = this.defaultImageUrl;
    this.imageError = '';
    fileInput.value = ''; // Resets the native file input
    this.productForm.patchValue({ image: '' });
  }

  saveForm() {
    if (this.productForm.invalid || !this.uploadImage) {
      this.productForm.markAllAsTouched();
      return;
    }

    const payload = {
      ...this.productForm.value,
      imageFile: this.uploadImage,
      previewUrl: this.imageUrl
    };

    console.log('Form Valid:', payload);
    this.dialogRef.close(payload);
  }

  cancelForm(): void {
    this.dialogRef.close();
  }
  cancelFrom() {
    this.dialogRef.close();
  }
}

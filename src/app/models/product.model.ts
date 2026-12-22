export interface ProductReview {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail?: string;
}

export interface Product {
  id: number;
  title: string;
  description?: string;
  category: string;

  price: number;
  discountPercentage: number;
  discountedPrice?: number;
  rating?: number;
  stock: number;

  brand?: string;
  tags?: string[];
  reviews?: ProductReview[];
  status: string;

  availabilityStatus: string;
  thumbnail?: string;
  images?: string[];

  // Manually added product properties
  imageFile?: File;
  previewUrl?: string | ArrayBuffer | null;
}
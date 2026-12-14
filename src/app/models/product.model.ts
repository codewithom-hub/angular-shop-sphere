export interface Product {
  id: number;
  title: string;
  description?: string;
  category: string;

  price: number;
  discountPercentage: number;
  rating?: number;
  stock: number;

  brand?: string;
  tags?: string[];
  status: string;

  thumbnail?: string;
  images?: string[];

  // Manually added product properties
  imageFile?: File;
  previewUrl?: string | ArrayBuffer | null;
}
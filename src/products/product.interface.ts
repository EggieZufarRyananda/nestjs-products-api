// Interface untuk struktur data Product
export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  stock: number;
  isAvailable: boolean;
  createdAt: Date;
}

// DTO untuk membuat produk baru (tanpa id dan createdAt, dibuat otomatis)
export interface CreateProductDto {
  name: string;
  price: number;
  category: string;
  stock: number;
  isAvailable: boolean;
}

// DTO untuk update produk (semua field opsional)
export interface UpdateProductDto {
  name?: string;
  price?: number;
  category?: string;
  stock?: number;
  isAvailable?: boolean;
}

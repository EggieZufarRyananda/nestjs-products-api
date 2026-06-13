import { Injectable } from '@nestjs/common';
import { Product, CreateProductDto, UpdateProductDto } from './product.interface';

@Injectable()
export class ProductsService {
  // Data dummy awal (simulasi database) - minimal 5 produk
  private products: Product[] = [
    {
      id: 1,
      name: 'Laptop ASUS ROG',
      price: 15000000,
      category: 'Elektronik',
      stock: 10,
      isAvailable: true,
      createdAt: new Date('2024-01-15'),
    },
    {
      id: 2,
      name: 'Mouse Logitech G502',
      price: 750000,
      category: 'Aksesoris',
      stock: 50,
      isAvailable: true,
      createdAt: new Date('2024-01-20'),
    },
    {
      id: 3,
      name: 'Keyboard Mechanical RGB',
      price: 850000,
      category: 'Aksesoris',
      stock: 30,
      isAvailable: true,
      createdAt: new Date('2024-02-01'),
    },
    {
      id: 4,
      name: 'Monitor LG 27 inch 4K',
      price: 5500000,
      category: 'Elektronik',
      stock: 15,
      isAvailable: true,
      createdAt: new Date('2024-02-10'),
    },
    {
      id: 5,
      name: 'Headset Sony WH-1000XM5',
      price: 4500000,
      category: 'Audio',
      stock: 0,
      isAvailable: false,
      createdAt: new Date('2024-02-15'),
    },
    {
      id: 6,
      name: 'Webcam Logitech C920',
      price: 1200000,
      category: 'Aksesoris',
      stock: 20,
      isAvailable: true,
      createdAt: new Date('2024-03-01'),
    },
    {
      id: 7,
      name: 'Speaker JBL Flip 6',
      price: 1800000,
      category: 'Audio',
      stock: 12,
      isAvailable: true,
      createdAt: new Date('2024-03-05'),
    },
  ];

  // Counter untuk auto-increment ID
  private nextId: number = 8;

  // ============================================================
  // GET semua produk
  // ============================================================
  findAll(): Product[] {
    return this.products;
  }

  // ============================================================
  // GET produk berdasarkan ID
  // ============================================================
  findOne(id: number): Product | undefined {
    return this.products.find((product) => product.id === id);
  }

  // ============================================================
  // GET produk berdasarkan kategori
  // ============================================================
  findByCategory(category: string): Product[] {
    return this.products.filter(
      (product) =>
        product.category.toLowerCase() === category.toLowerCase(),
    );
  }

  // ============================================================
  // GET produk yang tersedia (stock > 0 && isAvailable = true)
  // ============================================================
  findAvailable(): Product[] {
    return this.products.filter(
      (product) => product.stock > 0 && product.isAvailable === true,
    );
  }

  // ============================================================
  // POST - Tambah produk baru
  // ============================================================
  create(createProductDto: CreateProductDto): Product {
    const newProduct: Product = {
      id: this.nextId++,
      ...createProductDto,
      createdAt: new Date(),
    };
    this.products.push(newProduct);
    return newProduct;
  }

  // ============================================================
  // PUT - Update produk (partial update - hanya field yang dikirim)
  // ============================================================
  update(id: number, updateData: UpdateProductDto): Product | undefined {
    const productIndex = this.products.findIndex(
      (product) => product.id === id,
    );

    if (productIndex === -1) {
      return undefined;
    }

    // Merge data lama dengan data baru (partial update)
    this.products[productIndex] = {
      ...this.products[productIndex],
      ...updateData,
    };

    return this.products[productIndex];
  }

  // ============================================================
  // DELETE - Hapus produk
  // ============================================================
  delete(id: number): boolean {
    const productIndex = this.products.findIndex(
      (product) => product.id === id,
    );

    if (productIndex === -1) {
      return false;
    }

    this.products.splice(productIndex, 1);
    return true;
  }

  // ============================================================
  // Helper: Dapatkan semua kategori yang ada
  // ============================================================
  getCategories(): string[] {
    const categories = this.products.map((product) => product.category);
    return [...new Set(categories)]; // Hapus duplikat
  }
}

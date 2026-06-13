import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import {
  Product,
  CreateProductDto,
  UpdateProductDto,
} from './product.interface';

@Controller('products') // Base route: /products
export class ProductsController {
  // Dependency Injection: NestJS otomatis menginjeksi ProductsService
  constructor(private readonly productsService: ProductsService) {}

  // ============================================================
  // GET /products/available
  // Harus didefinisikan SEBELUM GET /products/:id
  // agar 'available' tidak dianggap sebagai :id
  // ============================================================
  @Get('available')
  findAvailable(): object {
    const products = this.productsService.findAvailable();
    return {
      success: true,
      message: 'Produk yang tersedia berhasil diambil',
      total: products.length,
      data: products,
    };
  }

  // ============================================================
  // GET /products/category/:category
  // Filter berdasarkan kategori
  // ============================================================
  @Get('category/:category')
  findByCategory(@Param('category') category: string): object {
    const products = this.productsService.findByCategory(category);

    if (products.length === 0) {
      return {
        success: false,
        message: `Tidak ada produk dengan kategori '${category}'`,
        data: [],
      };
    }

    return {
      success: true,
      message: `Produk dengan kategori '${category}' berhasil diambil`,
      total: products.length,
      data: products,
    };
  }

  // ============================================================
  // GET /products
  // Mengembalikan semua produk
  // ============================================================
  @Get()
  findAll(): object {
    const products = this.productsService.findAll();
    return {
      success: true,
      message: 'Semua produk berhasil diambil',
      total: products.length,
      data: products,
    };
  }

  // ============================================================
  // GET /products/:id
  // Mengembalikan produk berdasarkan ID
  // ============================================================
  @Get(':id')
  findOne(@Param('id') id: string): object {
    const productId = parseInt(id);

    // Validasi: pastikan id adalah angka
    if (isNaN(productId)) {
      return {
        success: false,
        message: `ID '${id}' tidak valid. ID harus berupa angka.`,
        data: null,
      };
    }

    const product = this.productsService.findOne(productId);

    if (!product) {
      return {
        success: false,
        message: `Produk dengan ID ${productId} tidak ditemukan`,
        data: null,
      };
    }

    return {
      success: true,
      message: `Produk dengan ID ${productId} berhasil diambil`,
      data: product,
    };
  }

  // ============================================================
  // POST /products
  // Menambah produk baru
  // ============================================================
  @Post()
  @HttpCode(HttpStatus.CREATED) // Response code 201
  create(@Body() createProductDto: CreateProductDto): object {
    // Validasi field wajib
    const { name, price, category, stock } = createProductDto;

    if (!name || name.trim() === '') {
      return {
        success: false,
        message: 'Field "name" wajib diisi',
        data: null,
      };
    }

    if (price === undefined || price === null || isNaN(price) || price < 0) {
      return {
        success: false,
        message: 'Field "price" wajib diisi dan harus berupa angka positif',
        data: null,
      };
    }

    if (!category || category.trim() === '') {
      return {
        success: false,
        message: 'Field "category" wajib diisi',
        data: null,
      };
    }

    if (stock === undefined || stock === null || isNaN(stock) || stock < 0) {
      return {
        success: false,
        message: 'Field "stock" wajib diisi dan harus berupa angka positif',
        data: null,
      };
    }

    // Set isAvailable otomatis berdasarkan stock jika tidak dikirim
    if (createProductDto.isAvailable === undefined) {
      createProductDto.isAvailable = stock > 0;
    }

    const newProduct = this.productsService.create(createProductDto);

    return {
      success: true,
      message: 'Produk baru berhasil ditambahkan',
      data: newProduct,
    };
  }

  // ============================================================
  // PUT /products/:id
  // Update produk berdasarkan ID (partial update)
  // ============================================================
  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() updateData: UpdateProductDto,
  ): object {
    const productId = parseInt(id);

    // Validasi: pastikan id adalah angka
    if (isNaN(productId)) {
      return {
        success: false,
        message: `ID '${id}' tidak valid. ID harus berupa angka.`,
        data: null,
      };
    }

    // Validasi: pastikan ada data yang diupdate
    if (!updateData || Object.keys(updateData).length === 0) {
      return {
        success: false,
        message: 'Tidak ada data yang dikirim untuk diupdate',
        data: null,
      };
    }

    // Validasi nilai jika ada
    if (updateData.price !== undefined && (isNaN(updateData.price) || updateData.price < 0)) {
      return {
        success: false,
        message: 'Field "price" harus berupa angka positif',
        data: null,
      };
    }

    if (updateData.stock !== undefined && (isNaN(updateData.stock) || updateData.stock < 0)) {
      return {
        success: false,
        message: 'Field "stock" harus berupa angka positif',
        data: null,
      };
    }

    const updatedProduct = this.productsService.update(productId, updateData);

    if (!updatedProduct) {
      return {
        success: false,
        message: `Produk dengan ID ${productId} tidak ditemukan`,
        data: null,
      };
    }

    return {
      success: true,
      message: `Produk dengan ID ${productId} berhasil diupdate`,
      data: updatedProduct,
    };
  }

  // ============================================================
  // DELETE /products/:id
  // Menghapus produk berdasarkan ID
  // ============================================================
  @Delete(':id')
  delete(@Param('id') id: string): object {
    const productId = parseInt(id);

    // Validasi: pastikan id adalah angka
    if (isNaN(productId)) {
      return {
        success: false,
        message: `ID '${id}' tidak valid. ID harus berupa angka.`,
      };
    }

    const deleted = this.productsService.delete(productId);

    if (!deleted) {
      return {
        success: false,
        message: `Produk dengan ID ${productId} tidak ditemukan`,
      };
    }

    return {
      success: true,
      message: `Produk dengan ID ${productId} berhasil dihapus`,
    };
  }
}

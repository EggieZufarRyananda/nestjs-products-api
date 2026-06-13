import { Test, TestingModule } from '@nestjs/testing';
import { ProductsService } from './products.service';

describe('ProductsService', () => {
  let service: ProductsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProductsService],
    }).compile();

    service = module.get<ProductsService>(ProductsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return all products', () => {
    const products = service.findAll();
    expect(products).toBeInstanceOf(Array);
    expect(products.length).toBeGreaterThan(0);
  });

  it('should find product by id', () => {
    const product = service.findOne(1);
    expect(product).toBeDefined();
    expect(product?.id).toBe(1);
  });

  it('should return undefined for non-existent id', () => {
    const product = service.findOne(9999);
    expect(product).toBeUndefined();
  });

  it('should create a new product', () => {
    const newProduct = service.create({
      name: 'Test Product',
      price: 100000,
      category: 'Test',
      stock: 5,
      isAvailable: true,
    });
    expect(newProduct).toBeDefined();
    expect(newProduct.name).toBe('Test Product');
    expect(newProduct.id).toBeDefined();
  });

  it('should filter available products', () => {
    const available = service.findAvailable();
    available.forEach((p) => {
      expect(p.stock).toBeGreaterThan(0);
      expect(p.isAvailable).toBe(true);
    });
  });

  it('should filter products by category', () => {
    const electronics = service.findByCategory('Elektronik');
    electronics.forEach((p) => {
      expect(p.category.toLowerCase()).toBe('elektronik');
    });
  });

  it('should delete a product', () => {
    const result = service.delete(1);
    expect(result).toBe(true);
    expect(service.findOne(1)).toBeUndefined();
  });

  it('should return false when deleting non-existent product', () => {
    const result = service.delete(9999);
    expect(result).toBe(false);
  });
});

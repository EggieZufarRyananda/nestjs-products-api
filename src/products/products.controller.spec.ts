import { Test, TestingModule } from '@nestjs/testing';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';

describe('ProductsController', () => {
  let controller: ProductsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductsController],
      providers: [ProductsService],
    }).compile();

    controller = module.get<ProductsController>(ProductsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('findAll should return all products', () => {
    const result = controller.findAll() as any;
    expect(result.success).toBe(true);
    expect(result.data).toBeInstanceOf(Array);
  });

  it('findOne should return product with valid id', () => {
    const result = controller.findOne('1') as any;
    expect(result.success).toBe(true);
    expect(result.data.id).toBe(1);
  });

  it('findOne should return error for invalid id', () => {
    const result = controller.findOne('9999') as any;
    expect(result.success).toBe(false);
  });

  it('create should add new product', () => {
    const result = controller.create({
      name: 'New Product',
      price: 50000,
      category: 'Test',
      stock: 10,
      isAvailable: true,
    }) as any;
    expect(result.success).toBe(true);
    expect(result.data.name).toBe('New Product');
  });

  it('delete should remove existing product', () => {
    const result = controller.delete('2') as any;
    expect(result.success).toBe(true);
  });
});

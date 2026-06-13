import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS untuk kemudahan testing
  app.enableCors();

  await app.listen(3000);
  console.log(`\n🚀 Application is running on: http://localhost:3000`);
  console.log(`📦 Products API ready!`);
  console.log(`\nEndpoints tersedia:`);
  console.log(`  GET    http://localhost:3000/products`);
  console.log(`  GET    http://localhost:3000/products/available`);
  console.log(`  GET    http://localhost:3000/products/:id`);
  console.log(`  GET    http://localhost:3000/products/category/:category`);
  console.log(`  POST   http://localhost:3000/products`);
  console.log(`  PUT    http://localhost:3000/products/:id`);
  console.log(`  DELETE http://localhost:3000/products/:id\n`);
}
bootstrap();

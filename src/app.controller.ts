import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): object {
    return this.appService.getWelcome();
  }

  @Get('ping')
  ping(): object {
    return {
      message: 'pong',
      timestamp: new Date().toISOString(),
    };
  }

  @Get('about')
  about(): object {
    return {
      app: 'NestJS Products API',
      version: '1.0.0',
      description: 'Tugas 7 - Pemrograman Web (ST084)',
      endpoints: {
        products: '/products',
        productById: '/products/:id',
        productsByCategory: '/products/category/:category',
        availableProducts: '/products/available',
      },
    };
  }
}

import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getWelcome(): object {
    return {
      message: 'Selamat datang di NestJS Products API!',
      version: '1.0.0',
      documentation: 'Akses /about untuk informasi lengkap endpoint',
    };
  }
}

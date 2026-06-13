import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('root', () => {
    it('should return welcome message', () => {
      const result = appController.getHello() as any;
      expect(result).toHaveProperty('message');
    });
  });

  describe('ping', () => {
    it('should return pong with timestamp', () => {
      const result = appController.ping() as any;
      expect(result.message).toBe('pong');
      expect(result).toHaveProperty('timestamp');
    });
  });
});

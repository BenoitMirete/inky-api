import { Test, TestingModule } from '@nestjs/testing';
import { WelcomeController } from './welcome.controller';
import { WelcomeService } from './welcome.service';

describe('WelcomeController', () => {
  let controller: WelcomeController;
  let service: WelcomeService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [WelcomeController],
      providers: [WelcomeService],
    }).compile();

    controller = module.get<WelcomeController>(WelcomeController);
    service = module.get<WelcomeService>(WelcomeService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getWelcome', () => {
    it('should return welcome message', () => {
      const expectedResult = {
        message: 'Welcome to Inky API! 🎨',
        version: '1.0.0',
        timestamp: '2023-01-01T00:00:00.000Z',
      };

      const getWelcomeMessageSpy = jest
        .spyOn(service, 'getWelcomeMessage')
        .mockReturnValue(expectedResult);

      const result = controller.getWelcome();

      expect(result).toEqual(expectedResult);
      expect(getWelcomeMessageSpy).toHaveBeenCalled();
    });
  });

  describe('getHealth', () => {
    it('should return health status', () => {
      const expectedResult = {
        status: 'healthy',
        uptime: 123.45,
      };

      const getHealthStatusSpy = jest
        .spyOn(service, 'getHealthStatus')
        .mockReturnValue(expectedResult);

      const result = controller.getHealth();

      expect(result).toEqual(expectedResult);
      expect(getHealthStatusSpy).toHaveBeenCalled();
    });
  });
});

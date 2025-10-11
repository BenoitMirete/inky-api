import { Test, TestingModule } from '@nestjs/testing';
import { WelcomeService } from './welcome.service';

describe('WelcomeService', () => {
  let service: WelcomeService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [WelcomeService],
    }).compile();

    service = module.get<WelcomeService>(WelcomeService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('getWelcomeMessage', () => {
    it('should return welcome message with correct structure', () => {
      const result = service.getWelcomeMessage();

      expect(result).toHaveProperty('message');
      expect(result).toHaveProperty('version');
      expect(result).toHaveProperty('timestamp');
      expect(result.message).toBe('Welcome to Inky API! 🎨');
      expect(result.version).toBe('1.0.0');
      expect(typeof result.timestamp).toBe('string');
    });

    it('should return a valid ISO timestamp', () => {
      const result = service.getWelcomeMessage();
      const timestamp = new Date(result.timestamp);

      expect(timestamp).toBeInstanceOf(Date);
      expect(timestamp.getTime()).not.toBeNaN();
    });
  });

  describe('getHealthStatus', () => {
    it('should return health status with correct structure', () => {
      const result = service.getHealthStatus();

      expect(result).toHaveProperty('status');
      expect(result).toHaveProperty('uptime');
      expect(result.status).toBe('healthy');
      expect(typeof result.uptime).toBe('number');
      expect(result.uptime).toBeGreaterThanOrEqual(0);
    });
  });
});

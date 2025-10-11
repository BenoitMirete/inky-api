import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { WelcomeModule } from '../src/welcome/welcome.module';

describe('Welcome (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [WelcomeModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  describe('/ (GET)', () => {
    it('should return welcome message', () => {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      return request(app.getHttpServer())
        .get('/')
        .expect(200)
        .expect((res) => {
          const body = res.body as {
            message: string;
            version: string;
            timestamp: string;
          };
          expect(res.body).toHaveProperty('message');
          expect(res.body).toHaveProperty('version');
          expect(res.body).toHaveProperty('timestamp');
          expect(body.message).toBe('Welcome to Inky API! 🎨');
          expect(body.version).toBe('1.0.0');
          expect(typeof body.timestamp).toBe('string');
        });
    });
  });

  describe('/health (GET)', () => {
    it('should return health status', () => {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      return request(app.getHttpServer())
        .get('/health')
        .expect(200)
        .expect((res) => {
          const body = res.body as { status: string; uptime: number };
          expect(res.body).toHaveProperty('status');
          expect(res.body).toHaveProperty('uptime');
          expect(body.status).toBe('healthy');
          expect(typeof body.uptime).toBe('number');
          expect(body.uptime).toBeGreaterThanOrEqual(0);
        });
    });
  });
});

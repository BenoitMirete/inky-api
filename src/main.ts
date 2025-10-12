import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Set global API prefix
  app.setGlobalPrefix('api/v1');

  // Swagger configuration
  const config = new DocumentBuilder()
    .setTitle('Inky API')
    .setDescription(
      'A modern NestJS API for brand and product range management',
    )
    .setVersion('1.0')
    .addTag('welcome', 'Welcome and health check endpoints')
    .addTag('brands', 'Brand management endpoints')
    .addTag('product-ranges', 'Product range management endpoints')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/v1/docs', app, document);

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();

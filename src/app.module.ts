import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WelcomeModule } from './welcome/welcome.module';
import { BrandsModule } from './brands/brands.module';
import { ProductRangesModule } from './product-ranges/product-ranges.module';
import { Brand } from './brands/entities/brand.entity';
import { ProductRange } from './product-ranges/entities/product-range.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432'),
      username: process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres',
      database: process.env.DB_DATABASE || 'inky_api',
      entities: [Brand, ProductRange],
      synchronize: process.env.NODE_ENV !== 'production',
      logging: process.env.NODE_ENV === 'development',
    }),
    WelcomeModule,
    BrandsModule,
    ProductRangesModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}

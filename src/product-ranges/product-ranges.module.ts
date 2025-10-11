import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductRangesService } from './product-ranges.service';
import { ProductRangesController } from './product-ranges.controller';
import { ProductRange } from './entities/product-range.entity';

/**
 * Module responsible for product range functionality
 */
@Module({
  imports: [TypeOrmModule.forFeature([ProductRange])],
  controllers: [ProductRangesController],
  providers: [ProductRangesService],
  exports: [ProductRangesService],
})
export class ProductRangesModule {}

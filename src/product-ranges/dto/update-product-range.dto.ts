import { PartialType } from '@nestjs/swagger';
import { CreateProductRangeDto } from './create-product-range.dto';

/**
 * DTO for updating an existing product range
 */
export class UpdateProductRangeDto extends PartialType(CreateProductRangeDto) {}

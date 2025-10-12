import { IsString, IsOptional, IsUUID, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/**
 * DTO for creating a new product range
 */
export class CreateProductRangeDto {
  /**
   * Name of the product range
   */
  @ApiProperty({
    description: 'Name of the product range',
    example: 'Air Max 270',
    maxLength: 255,
  })
  @IsString()
  @MaxLength(255)
  name!: string;

  /**
   * Optional description of the product range
   */
  @ApiPropertyOptional({
    description: 'Optional description of the product range',
    example: 'Comfortable running shoes with Air Max technology',
  })
  @IsOptional()
  @IsString()
  description?: string;

  /**
   * ID of the brand this product range belongs to
   */
  @ApiProperty({
    description: 'ID of the brand this product range belongs to',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsUUID()
  brandId!: string;
}

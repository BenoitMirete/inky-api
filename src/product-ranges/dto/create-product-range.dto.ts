import {
  IsString,
  IsOptional,
  IsUrl,
  IsNumber,
  IsBoolean,
  IsUUID,
  MaxLength,
  Min,
} from 'class-validator';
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
  name: string;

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
   * Optional link/URL for the product range
   */
  @ApiPropertyOptional({
    description: 'Optional link/URL for the product range',
    example: 'https://nike.com/air-max-270',
    maxLength: 500,
  })
  @IsOptional()
  @IsUrl()
  @MaxLength(500)
  link?: string;

  /**
   * Optional price of the product range
   */
  @ApiPropertyOptional({
    description: 'Optional price of the product range',
    example: 150.0,
    minimum: 0,
  })
  @IsOptional()
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  price?: number;

  /**
   * Optional currency for the price
   */
  @ApiPropertyOptional({
    description: 'Optional currency for the price',
    example: 'USD',
    maxLength: 3,
  })
  @IsOptional()
  @IsString()
  @MaxLength(3)
  currency?: string;

  /**
   * Whether the product range is active
   */
  @ApiPropertyOptional({
    description: 'Whether the product range is active',
    example: true,
    default: true,
  })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  /**
   * ID of the brand this product range belongs to
   */
  @ApiProperty({
    description: 'ID of the brand this product range belongs to',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsUUID()
  brandId: string;
}

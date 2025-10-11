import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/**
 * DTO for product range response data
 */
export class ProductRangeResponseDto {
  /**
   * Unique identifier for the product range
   */
  @ApiProperty({
    description: 'Unique identifier for the product range',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  id: string;

  /**
   * Name of the product range
   */
  @ApiProperty({
    description: 'Name of the product range',
    example: 'Air Max 270',
  })
  name: string;

  /**
   * Optional description of the product range
   */
  @ApiPropertyOptional({
    description: 'Optional description of the product range',
    example: 'Comfortable running shoes with Air Max technology',
  })
  description?: string;

  /**
   * Optional link/URL for the product range
   */
  @ApiPropertyOptional({
    description: 'Optional link/URL for the product range',
    example: 'https://nike.com/air-max-270',
  })
  link?: string;

  /**
   * Optional price of the product range
   */
  @ApiPropertyOptional({
    description: 'Optional price of the product range',
    example: 150.00,
  })
  price?: number;

  /**
   * Optional currency for the price
   */
  @ApiPropertyOptional({
    description: 'Optional currency for the price',
    example: 'USD',
  })
  currency?: string;

  /**
   * Whether the product range is active
   */
  @ApiProperty({
    description: 'Whether the product range is active',
    example: true,
  })
  isActive: boolean;

  /**
   * ID of the brand this product range belongs to
   */
  @ApiProperty({
    description: 'ID of the brand this product range belongs to',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  brandId: string;

  /**
   * Timestamp when the product range was created
   */
  @ApiProperty({
    description: 'Timestamp when the product range was created',
    example: '2025-10-11T14:23:35.725Z',
  })
  createdAt: Date;

  /**
   * Timestamp when the product range was last updated
   */
  @ApiProperty({
    description: 'Timestamp when the product range was last updated',
    example: '2025-10-11T14:23:35.725Z',
  })
  updatedAt: Date;
}

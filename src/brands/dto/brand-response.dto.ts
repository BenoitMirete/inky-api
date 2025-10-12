import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/**
 * DTO for brand response data
 */
export class BrandResponseDto {
  /**
   * Unique identifier for the brand
   */
  @ApiProperty({
    description: 'Unique identifier for the brand',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  id!: string;

  /**
   * Name of the brand
   */
  @ApiProperty({
    description: 'Name of the brand',
    example: 'Nike',
  })
  name!: string;

  /**
   * Optional link/URL for the brand
   */
  @ApiPropertyOptional({
    description: 'Optional link/URL for the brand',
    example: 'https://nike.com',
  })
  link?: string;

  /**
   * Optional description of the brand
   */
  @ApiPropertyOptional({
    description: 'Optional description of the brand',
    example: 'Just Do It',
  })
  description?: string;

  /**
   * Timestamp when the brand was created
   */
  @ApiProperty({
    description: 'Timestamp when the brand was created',
    example: '2025-10-11T14:23:35.725Z',
  })
  createdAt!: Date;

  /**
   * Timestamp when the brand was last updated
   */
  @ApiProperty({
    description: 'Timestamp when the brand was last updated',
    example: '2025-10-11T14:23:35.725Z',
  })
  updatedAt!: Date;
}

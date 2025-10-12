import { IsString, IsOptional, IsUrl, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/**
 * DTO for creating a new brand
 */
export class CreateBrandDto {
  /**
   * Name of the brand
   */
  @ApiProperty({
    description: 'Name of the brand',
    example: 'Nike',
    maxLength: 255,
  })
  @IsString()
  @MaxLength(255)
  name!: string;

  /**
   * Optional link/URL for the brand
   */
  @ApiPropertyOptional({
    description: 'Optional link/URL for the brand',
    example: 'https://nike.com',
    maxLength: 500,
  })
  @IsOptional()
  @IsUrl()
  @MaxLength(500)
  link?: string;

  /**
   * Optional description of the brand
   */
  @ApiPropertyOptional({
    description: 'Optional description of the brand',
    example: 'Just Do It',
  })
  @IsOptional()
  @IsString()
  description?: string;
}

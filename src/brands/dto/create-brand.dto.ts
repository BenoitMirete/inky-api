import { IsString, IsOptional, IsUrl, MaxLength } from 'class-validator';

/**
 * DTO for creating a new brand
 */
export class CreateBrandDto {
  /**
   * Name of the brand
   */
  @IsString()
  @MaxLength(255)
  name: string;

  /**
   * Optional link/URL for the brand
   */
  @IsOptional()
  @IsUrl()
  @MaxLength(500)
  link?: string;

  /**
   * Optional description of the brand
   */
  @IsOptional()
  @IsString()
  description?: string;
}

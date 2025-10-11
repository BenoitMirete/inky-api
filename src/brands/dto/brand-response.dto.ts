/**
 * DTO for brand response data
 */
export class BrandResponseDto {
  /**
   * Unique identifier for the brand
   */
  id: string;

  /**
   * Name of the brand
   */
  name: string;

  /**
   * Optional link/URL for the brand
   */
  link?: string;

  /**
   * Optional description of the brand
   */
  description?: string;

  /**
   * Timestamp when the brand was created
   */
  createdAt: Date;

  /**
   * Timestamp when the brand was last updated
   */
  updatedAt: Date;
}

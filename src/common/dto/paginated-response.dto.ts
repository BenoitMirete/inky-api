import { ApiProperty } from '@nestjs/swagger';

/**
 * Generic paginated response DTO
 */
export class PaginatedResponseDto<T> {
  /**
   * Array of items for the current page
   */
  @ApiProperty({
    description: 'Array of items for the current page',
    isArray: true,
  })
  data!: T[];

  /**
   * Current page number
   */
  @ApiProperty({
    description: 'Current page number',
    example: 1,
  })
  page!: number;

  /**
   * Number of items per page
   */
  @ApiProperty({
    description: 'Number of items per page',
    example: 10,
  })
  limit!: number;

  /**
   * Total number of items
   */
  @ApiProperty({
    description: 'Total number of items',
    example: 25,
  })
  total!: number;

  /**
   * Total number of pages
   */
  @ApiProperty({
    description: 'Total number of pages',
    example: 3,
  })
  totalPages!: number;

  /**
   * Whether there is a next page
   */
  @ApiProperty({
    description: 'Whether there is a next page',
    example: true,
  })
  hasNext!: boolean;

  /**
   * Whether there is a previous page
   */
  @ApiProperty({
    description: 'Whether there is a previous page',
    example: false,
  })
  hasPrev!: boolean;
}

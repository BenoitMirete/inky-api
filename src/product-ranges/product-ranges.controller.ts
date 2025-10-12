import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
  ApiQuery,
} from '@nestjs/swagger';
import { ProductRangesService } from './product-ranges.service';
import { CreateProductRangeDto } from './dto/create-product-range.dto';
import { UpdateProductRangeDto } from './dto/update-product-range.dto';
import { ProductRangeResponseDto } from './dto/product-range-response.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
import { PaginatedResponseDto } from '../common/dto/paginated-response.dto';

/**
 * Controller responsible for handling product range-related HTTP requests
 */
@ApiTags('product-ranges')
@Controller('product-ranges')
export class ProductRangesController {
  constructor(private readonly productRangesService: ProductRangesService) {}

  /**
   * Create a new product range
   * @param createProductRangeDto - Product range data to create
   * @returns Created product range
   */
  @Post()
  @ApiOperation({ summary: 'Create a new product range' })
  @ApiBody({ type: CreateProductRangeDto })
  @ApiResponse({
    status: 201,
    description: 'Product range created successfully',
    type: ProductRangeResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Invalid input data' })
  async create(
    @Body() createProductRangeDto: CreateProductRangeDto,
  ): Promise<ProductRangeResponseDto> {
    return this.productRangesService.create(createProductRangeDto);
  }

  /**
   * Get all product ranges with pagination
   * @param paginationDto - Pagination parameters
   * @returns Paginated list of all product ranges
   */
  @Get()
  @ApiOperation({ summary: 'Get all product ranges with pagination' })
  @ApiQuery({
    name: 'page',
    required: false,
    description: 'Page number (1-based)',
    example: 1,
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    description: 'Number of items per page',
    example: 10,
  })
  @ApiResponse({
    status: 200,
    description: 'Paginated list of product ranges',
    type: PaginatedResponseDto<ProductRangeResponseDto>,
  })
  async findAll(
    @Query() paginationDto: PaginationDto,
  ): Promise<PaginatedResponseDto<ProductRangeResponseDto>> {
    return this.productRangesService.findAll(paginationDto);
  }

  /**
   * Get product ranges by brand ID with pagination
   * @param brandId - Brand ID
   * @param paginationDto - Pagination parameters
   * @returns Paginated list of product ranges for the brand
   */
  @Get('brand/:brandId')
  @ApiOperation({ summary: 'Get product ranges by brand ID with pagination' })
  @ApiParam({
    name: 'brandId',
    description: 'Brand UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiQuery({
    name: 'page',
    required: false,
    description: 'Page number (1-based)',
    example: 1,
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    description: 'Number of items per page',
    example: 10,
  })
  @ApiResponse({
    status: 200,
    description: 'Paginated list of product ranges for the brand',
    type: PaginatedResponseDto<ProductRangeResponseDto>,
  })
  async findByBrandId(
    @Param('brandId') brandId: string,
    @Query() paginationDto: PaginationDto,
  ): Promise<PaginatedResponseDto<ProductRangeResponseDto>> {
    return this.productRangesService.findByBrandId(brandId, paginationDto);
  }

  /**
   * Get a product range by ID
   * @param id - Product range ID
   * @returns Product range if found
   */
  @Get(':id')
  @ApiOperation({ summary: 'Get a product range by ID' })
  @ApiParam({
    name: 'id',
    description: 'Product range UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiResponse({
    status: 200,
    description: 'Product range found',
    type: ProductRangeResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Product range not found' })
  async findOne(@Param('id') id: string): Promise<ProductRangeResponseDto> {
    return this.productRangesService.findOne(id);
  }

  /**
   * Update a product range
   * @param id - Product range ID
   * @param updateProductRangeDto - Product range data to update
   * @returns Updated product range
   */
  @Patch(':id')
  @ApiOperation({ summary: 'Update a product range' })
  @ApiParam({
    name: 'id',
    description: 'Product range UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiBody({ type: UpdateProductRangeDto })
  @ApiResponse({
    status: 200,
    description: 'Product range updated successfully',
    type: ProductRangeResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Product range not found' })
  @ApiResponse({ status: 400, description: 'Invalid input data' })
  async update(
    @Param('id') id: string,
    @Body() updateProductRangeDto: UpdateProductRangeDto,
  ): Promise<ProductRangeResponseDto> {
    return this.productRangesService.update(id, updateProductRangeDto);
  }

  /**
   * Delete a product range
   * @param id - Product range ID
   */
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a product range' })
  @ApiParam({
    name: 'id',
    description: 'Product range UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiResponse({
    status: 204,
    description: 'Product range deleted successfully',
  })
  @ApiResponse({ status: 404, description: 'Product range not found' })
  async remove(@Param('id') id: string): Promise<void> {
    return this.productRangesService.remove(id);
  }
}

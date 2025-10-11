import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductRange } from './entities/product-range.entity';
import { CreateProductRangeDto } from './dto/create-product-range.dto';
import { UpdateProductRangeDto } from './dto/update-product-range.dto';
import { ProductRangeResponseDto } from './dto/product-range-response.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
import { PaginatedResponseDto } from '../common/dto/paginated-response.dto';

/**
 * Service responsible for handling product range business logic
 */
@Injectable()
export class ProductRangesService {
  constructor(
    @InjectRepository(ProductRange)
    private readonly productRangeRepository: Repository<ProductRange>,
  ) {}

  /**
   * Create a new product range
   * @param createProductRangeDto - Product range data to create
   * @returns Created product range
   */
  async create(
    createProductRangeDto: CreateProductRangeDto,
  ): Promise<ProductRangeResponseDto> {
    const productRange = this.productRangeRepository.create(
      createProductRangeDto,
    );
    const savedProductRange =
      await this.productRangeRepository.save(productRange);

    return this.mapToResponseDto(savedProductRange);
  }

  /**
   * Get all product ranges with pagination
   * @param paginationDto - Pagination parameters
   * @returns Paginated list of product ranges
   */
  async findAll(
    paginationDto: PaginationDto,
  ): Promise<PaginatedResponseDto<ProductRangeResponseDto>> {
    const { page = 1, limit = 10 } = paginationDto;
    const skip = (page - 1) * limit;

    const [productRanges, total] =
      await this.productRangeRepository.findAndCount({
        relations: ['brand'],
        skip,
        take: limit,
        order: { createdAt: 'DESC' },
      });

    const totalPages = Math.ceil(total / limit);

    return {
      data: productRanges.map((productRange) =>
        this.mapToResponseDto(productRange),
      ),
      page,
      limit,
      total,
      totalPages,
      hasNext: page < totalPages,
      hasPrev: page > 1,
    };
  }

  /**
   * Get product ranges by brand ID with pagination
   * @param brandId - Brand ID
   * @param paginationDto - Pagination parameters
   * @returns Paginated list of product ranges for the brand
   */
  async findByBrandId(
    brandId: string,
    paginationDto: PaginationDto,
  ): Promise<PaginatedResponseDto<ProductRangeResponseDto>> {
    const { page = 1, limit = 10 } = paginationDto;
    const skip = (page - 1) * limit;

    const [productRanges, total] =
      await this.productRangeRepository.findAndCount({
        where: { brandId },
        relations: ['brand'],
        skip,
        take: limit,
        order: { createdAt: 'DESC' },
      });

    const totalPages = Math.ceil(total / limit);

    return {
      data: productRanges.map((productRange) =>
        this.mapToResponseDto(productRange),
      ),
      page,
      limit,
      total,
      totalPages,
      hasNext: page < totalPages,
      hasPrev: page > 1,
    };
  }

  /**
   * Get a product range by ID
   * @param id - Product range ID
   * @returns Product range if found
   * @throws NotFoundException if product range not found
   */
  async findOne(id: string): Promise<ProductRangeResponseDto> {
    const productRange = await this.productRangeRepository.findOne({
      where: { id },
      relations: ['brand'],
    });

    if (!productRange) {
      throw new NotFoundException(`Product range with ID ${id} not found`);
    }

    return this.mapToResponseDto(productRange);
  }

  /**
   * Update a product range
   * @param id - Product range ID
   * @param updateProductRangeDto - Product range data to update
   * @returns Updated product range
   * @throws NotFoundException if product range not found
   */
  async update(
    id: string,
    updateProductRangeDto: UpdateProductRangeDto,
  ): Promise<ProductRangeResponseDto> {
    const productRange = await this.productRangeRepository.findOne({
      where: { id },
    });

    if (!productRange) {
      throw new NotFoundException(`Product range with ID ${id} not found`);
    }

    Object.assign(productRange, updateProductRangeDto);
    const updatedProductRange =
      await this.productRangeRepository.save(productRange);

    return this.mapToResponseDto(updatedProductRange);
  }

  /**
   * Delete a product range
   * @param id - Product range ID
   * @throws NotFoundException if product range not found
   */
  async remove(id: string): Promise<void> {
    const productRange = await this.productRangeRepository.findOne({
      where: { id },
    });

    if (!productRange) {
      throw new NotFoundException(`Product range with ID ${id} not found`);
    }

    await this.productRangeRepository.remove(productRange);
  }

  /**
   * Map ProductRange entity to response DTO
   * @param productRange - ProductRange entity
   * @returns ProductRangeResponseDto
   */
  private mapToResponseDto(
    productRange: ProductRange,
  ): ProductRangeResponseDto {
    return {
      id: productRange.id,
      name: productRange.name,
      description: productRange.description,
      link: productRange.link,
      price: productRange.price,
      currency: productRange.currency,
      isActive: productRange.isActive,
      brandId: productRange.brandId,
      createdAt: productRange.createdAt,
      updatedAt: productRange.updatedAt,
    };
  }
}

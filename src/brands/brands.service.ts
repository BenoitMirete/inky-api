import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Brand } from './entities/brand.entity';
import { CreateBrandDto } from './dto/create-brand.dto';
import { UpdateBrandDto } from './dto/update-brand.dto';
import { BrandResponseDto } from './dto/brand-response.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
import { PaginatedResponseDto } from '../common/dto/paginated-response.dto';

/**
 * Service responsible for brand business logic
 */
@Injectable()
export class BrandsService {
  constructor(
    @InjectRepository(Brand)
    private readonly brandRepository: Repository<Brand>,
  ) {}

  /**
   * Create a new brand
   * @param createBrandDto - Brand data to create
   * @returns Created brand
   */
  async create(createBrandDto: CreateBrandDto): Promise<BrandResponseDto> {
    const brand = this.brandRepository.create(createBrandDto);
    const savedBrand = await this.brandRepository.save(brand);
    return this.mapToResponseDto(savedBrand);
  }

  /**
   * Find all brands with pagination
   * @param paginationDto - Pagination parameters
   * @returns Paginated list of all brands
   */
  async findAll(
    paginationDto: PaginationDto,
  ): Promise<PaginatedResponseDto<BrandResponseDto>> {
    const { page = 1, limit = 10 } = paginationDto;
    const skip = (page - 1) * limit;

    const [brands, total] = await this.brandRepository.findAndCount({
      relations: ['productRanges'],
      skip,
      take: limit,
      order: { createdAt: 'DESC' },
    });

    const totalPages = Math.ceil(total / limit);

    return {
      data: brands.map((brand) => this.mapToResponseDto(brand)),
      page,
      limit,
      total,
      totalPages,
      hasNext: page < totalPages,
      hasPrev: page > 1,
    };
  }

  /**
   * Find a brand by ID
   * @param id - Brand ID
   * @returns Brand if found
   * @throws NotFoundException if brand not found
   */
  async findOne(id: string): Promise<BrandResponseDto> {
    const brand = await this.brandRepository.findOne({
      where: { id },
      relations: ['productRanges'],
    });
    if (!brand) {
      throw new NotFoundException(`Brand with ID ${id} not found`);
    }
    return this.mapToResponseDto(brand);
  }

  /**
   * Update a brand
   * @param id - Brand ID
   * @param updateBrandDto - Brand data to update
   * @returns Updated brand
   * @throws NotFoundException if brand not found
   */
  async update(
    id: string,
    updateBrandDto: UpdateBrandDto,
  ): Promise<BrandResponseDto> {
    const brand = await this.brandRepository.findOne({ where: { id } });
    if (!brand) {
      throw new NotFoundException(`Brand with ID ${id} not found`);
    }
    Object.assign(brand, updateBrandDto);
    const updatedBrand = await this.brandRepository.save(brand);
    return this.mapToResponseDto(updatedBrand);
  }

  /**
   * Remove a brand
   * @param id - Brand ID
   * @throws NotFoundException if brand not found
   */
  async remove(id: string): Promise<void> {
    const brand = await this.brandRepository.findOne({ where: { id } });
    if (!brand) {
      throw new NotFoundException(`Brand with ID ${id} not found`);
    }
    await this.brandRepository.remove(brand);
  }

  /**
   * Map Brand entity to response DTO
   * @param brand - Brand entity
   * @returns BrandResponseDto
   */
  private mapToResponseDto(brand: Brand): BrandResponseDto {
    return {
      id: brand.id,
      name: brand.name,
      link: brand.link,
      description: brand.description,
      createdAt: brand.createdAt,
      updatedAt: brand.updatedAt,
    };
  }
}

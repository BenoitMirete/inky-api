import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Brand } from './entities/brand.entity';
import { CreateBrandDto } from './dto/create-brand.dto';
import { UpdateBrandDto } from './dto/update-brand.dto';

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
  async create(createBrandDto: CreateBrandDto): Promise<Brand> {
    const brand = this.brandRepository.create(createBrandDto);
    return this.brandRepository.save(brand);
  }

  /**
   * Find all brands
   * @returns Array of all brands
   */
  async findAll(): Promise<Brand[]> {
    return this.brandRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  /**
   * Find a brand by ID
   * @param id - Brand ID
   * @returns Brand if found
   * @throws NotFoundException if brand not found
   */
  async findOne(id: string): Promise<Brand> {
    const brand = await this.brandRepository.findOne({ where: { id } });
    if (!brand) {
      throw new NotFoundException(`Brand with ID ${id} not found`);
    }
    return brand;
  }

  /**
   * Update a brand
   * @param id - Brand ID
   * @param updateBrandDto - Brand data to update
   * @returns Updated brand
   * @throws NotFoundException if brand not found
   */
  async update(id: string, updateBrandDto: UpdateBrandDto): Promise<Brand> {
    const brand = await this.findOne(id);
    Object.assign(brand, updateBrandDto);
    return this.brandRepository.save(brand);
  }

  /**
   * Remove a brand
   * @param id - Brand ID
   * @throws NotFoundException if brand not found
   */
  async remove(id: string): Promise<void> {
    const brand = await this.findOne(id);
    await this.brandRepository.remove(brand);
  }
}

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
} from '@nestjs/common';
import { BrandsService } from './brands.service';
import { CreateBrandDto } from './dto/create-brand.dto';
import { UpdateBrandDto } from './dto/update-brand.dto';
import { BrandResponseDto } from './dto/brand-response.dto';

/**
 * Controller responsible for handling brand-related HTTP requests
 */
@Controller('brands')
export class BrandsController {
  constructor(private readonly brandsService: BrandsService) {}

  /**
   * Create a new brand
   * @param createBrandDto - Brand data to create
   * @returns Created brand
   */
  @Post()
  async create(
    @Body() createBrandDto: CreateBrandDto,
  ): Promise<BrandResponseDto> {
    return this.brandsService.create(createBrandDto);
  }

  /**
   * Get all brands
   * @returns Array of all brands
   */
  @Get()
  async findAll(): Promise<BrandResponseDto[]> {
    return this.brandsService.findAll();
  }

  /**
   * Get a brand by ID
   * @param id - Brand ID
   * @returns Brand if found
   */
  @Get(':id')
  async findOne(@Param('id') id: string): Promise<BrandResponseDto> {
    return this.brandsService.findOne(id);
  }

  /**
   * Update a brand
   * @param id - Brand ID
   * @param updateBrandDto - Brand data to update
   * @returns Updated brand
   */
  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateBrandDto: UpdateBrandDto,
  ): Promise<BrandResponseDto> {
    return this.brandsService.update(id, updateBrandDto);
  }

  /**
   * Delete a brand
   * @param id - Brand ID
   */
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string): Promise<void> {
    return this.brandsService.remove(id);
  }
}

import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { NotFoundException } from '@nestjs/common';
import { BrandsService } from '../brands.service';
import { Brand } from '../entities/brand.entity';
import { CreateBrandDto } from '../dto/create-brand.dto';
import { UpdateBrandDto } from '../dto/update-brand.dto';
import { PaginationDto } from '../../common/dto/pagination.dto';

describe('BrandsService', () => {
  let service: BrandsService;

  const mockRepository = {
    create: jest.fn(),
    save: jest.fn(),
    find: jest.fn(),
    findAndCount: jest.fn(),
    findOne: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BrandsService,
        {
          provide: getRepositoryToken(Brand),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<BrandsService>(BrandsService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a new brand', async () => {
      const createBrandDto: CreateBrandDto = {
        name: 'Test Brand',
        link: 'https://testbrand.com',
        description: 'A test brand',
      };

      const expectedBrand: Brand = {
        id: '123e4567-e89b-12d3-a456-426614174000',
        name: 'Test Brand',
        link: 'https://testbrand.com',
        description: 'A test brand',
        createdAt: new Date(),
        updatedAt: new Date(),
        productRanges: [],
      };

      mockRepository.create.mockReturnValue(expectedBrand);
      mockRepository.save.mockResolvedValue(expectedBrand);

      const result = await service.create(createBrandDto);

      expect(mockRepository.create).toHaveBeenCalledWith(createBrandDto);
      expect(mockRepository.save).toHaveBeenCalledWith(expectedBrand);
      expect(result).toEqual({
        id: expectedBrand.id,
        name: expectedBrand.name,
        link: expectedBrand.link,
        description: expectedBrand.description,
        createdAt: expectedBrand.createdAt,
        updatedAt: expectedBrand.updatedAt,
      });
    });
  });

  describe('findAll', () => {
    it('should return paginated brands', async () => {
      const expectedBrands: Brand[] = [
        {
          id: '123e4567-e89b-12d3-a456-426614174000',
          name: 'Brand 1',
          link: 'https://brand1.com',
          description: 'Brand 1 description',
          createdAt: new Date(),
          updatedAt: new Date(),
          productRanges: [],
        },
        {
          id: '123e4567-e89b-12d3-a456-426614174001',
          name: 'Brand 2',
          link: 'https://brand2.com',
          description: 'Brand 2 description',
          createdAt: new Date(),
          updatedAt: new Date(),
          productRanges: [],
        },
      ];

      const paginationDto: PaginationDto = { page: 1, limit: 10 };
      mockRepository.findAndCount.mockResolvedValue([expectedBrands, 2]);

      const result = await service.findAll(paginationDto);

      expect(mockRepository.findAndCount).toHaveBeenCalledWith({
        relations: ['productRanges'],
        skip: 0,
        take: 10,
        order: { createdAt: 'DESC' },
      });
      expect(result).toEqual({
        data: expectedBrands.map((brand) => ({
          id: brand.id,
          name: brand.name,
          link: brand.link,
          description: brand.description,
          createdAt: brand.createdAt,
          updatedAt: brand.updatedAt,
        })),
        page: 1,
        limit: 10,
        total: 2,
        totalPages: 1,
        hasNext: false,
        hasPrev: false,
      });
    });
  });

  describe('findOne', () => {
    it('should return a brand when found', async () => {
      const brandId = '123e4567-e89b-12d3-a456-426614174000';
      const expectedBrand: Brand = {
        id: brandId,
        name: 'Test Brand',
        link: 'https://testbrand.com',
        description: 'A test brand',
        createdAt: new Date(),
        updatedAt: new Date(),
        productRanges: [],
      };

      mockRepository.findOne.mockResolvedValue(expectedBrand);

      const result = await service.findOne(brandId);

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: brandId },
        relations: ['productRanges'],
      });
      expect(result).toEqual({
        id: expectedBrand.id,
        name: expectedBrand.name,
        link: expectedBrand.link,
        description: expectedBrand.description,
        createdAt: expectedBrand.createdAt,
        updatedAt: expectedBrand.updatedAt,
      });
    });

    it('should throw NotFoundException when brand not found', async () => {
      const brandId = '123e4567-e89b-12d3-a456-426614174000';

      mockRepository.findOne.mockResolvedValue(null);

      await expect(service.findOne(brandId)).rejects.toThrow(NotFoundException);
      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: brandId },
        relations: ['productRanges'],
      });
    });
  });

  describe('update', () => {
    it('should update a brand when found', async () => {
      const brandId = '123e4567-e89b-12d3-a456-426614174000';
      const updateBrandDto: UpdateBrandDto = {
        name: 'Updated Brand',
        description: 'Updated description',
      };

      const existingBrand: Brand = {
        id: brandId,
        name: 'Original Brand',
        link: 'https://original.com',
        description: 'Original description',
        createdAt: new Date(),
        updatedAt: new Date(),
        productRanges: [],
      };

      const updatedBrand: Brand = {
        ...existingBrand,
        ...updateBrandDto,
      };

      mockRepository.findOne.mockResolvedValue(existingBrand);
      mockRepository.save.mockResolvedValue(updatedBrand);

      const result = await service.update(brandId, updateBrandDto);

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: brandId },
      });
      expect(mockRepository.save).toHaveBeenCalledWith(updatedBrand);
      expect(result).toEqual({
        id: updatedBrand.id,
        name: updatedBrand.name,
        link: updatedBrand.link,
        description: updatedBrand.description,
        createdAt: updatedBrand.createdAt,
        updatedAt: updatedBrand.updatedAt,
      });
    });

    it('should throw NotFoundException when brand not found', async () => {
      const brandId = '123e4567-e89b-12d3-a456-426614174000';
      const updateBrandDto: UpdateBrandDto = {
        name: 'Updated Brand',
      };

      mockRepository.findOne.mockResolvedValue(null);

      await expect(service.update(brandId, updateBrandDto)).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('remove', () => {
    it('should remove a brand when found', async () => {
      const brandId = '123e4567-e89b-12d3-a456-426614174000';
      const existingBrand: Brand = {
        id: brandId,
        name: 'Test Brand',
        link: 'https://testbrand.com',
        description: 'A test brand',
        createdAt: new Date(),
        updatedAt: new Date(),
        productRanges: [],
      };

      mockRepository.findOne.mockResolvedValue(existingBrand);
      mockRepository.remove.mockResolvedValue(existingBrand);

      await service.remove(brandId);

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: brandId },
      });
      expect(mockRepository.remove).toHaveBeenCalledWith(existingBrand);
    });

    it('should throw NotFoundException when brand not found', async () => {
      const brandId = '123e4567-e89b-12d3-a456-426614174000';

      mockRepository.findOne.mockResolvedValue(null);

      await expect(service.remove(brandId)).rejects.toThrow(NotFoundException);
    });
  });
});

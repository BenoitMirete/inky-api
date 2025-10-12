import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { NotFoundException } from '@nestjs/common';
import { ProductRangesService } from '../product-ranges.service';
import { ProductRange } from '../entities/product-range.entity';
import { CreateProductRangeDto } from '../dto/create-product-range.dto';
import { UpdateProductRangeDto } from '../dto/update-product-range.dto';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { Brand } from '../../brands/entities/brand.entity';

describe('ProductRangesService', () => {
  let service: ProductRangesService;

  const mockBrand: Brand = {
    id: '123e4567-e89b-12d3-a456-426614174000',
    name: 'Test Brand',
    link: 'https://testbrand.com',
    description: 'A test brand',
    createdAt: new Date(),
    updatedAt: new Date(),
    productRanges: [],
  };

  const mockRepository = {
    create: jest.fn(),
    save: jest.fn(),
    findAndCount: jest.fn(),
    findOne: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductRangesService,
        {
          provide: getRepositoryToken(ProductRange),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<ProductRangesService>(ProductRangesService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a new product range', async () => {
      const createProductRangeDto: CreateProductRangeDto = {
        name: 'Test Product Range',
        description: 'A test product range',
        link: 'https://testproduct.com',
        price: 100.0,
        currency: 'USD',
        isActive: true,
        brandId: '123e4567-e89b-12d3-a456-426614174000',
      };

      const expectedProductRange: ProductRange = {
        id: '123e4567-e89b-12d3-a456-426614174000',
        name: 'Test Product Range',
        description: 'A test product range',
        link: 'https://testproduct.com',
        price: 100.0,
        currency: 'USD',
        isActive: true,
        brandId: '123e4567-e89b-12d3-a456-426614174000',
        brand: mockBrand,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockRepository.create.mockReturnValue(expectedProductRange);
      mockRepository.save.mockResolvedValue(expectedProductRange);

      const result = await service.create(createProductRangeDto);

      expect(mockRepository.create).toHaveBeenCalledWith(createProductRangeDto);
      expect(mockRepository.save).toHaveBeenCalledWith(expectedProductRange);
      expect(result).toEqual({
        id: expectedProductRange.id,
        name: expectedProductRange.name,
        description: expectedProductRange.description,
        link: expectedProductRange.link,
        price: expectedProductRange.price,
        currency: expectedProductRange.currency,
        isActive: expectedProductRange.isActive,
        brandId: expectedProductRange.brandId,
        createdAt: expectedProductRange.createdAt,
        updatedAt: expectedProductRange.updatedAt,
      });
    });
  });

  describe('findAll', () => {
    it('should return paginated product ranges', async () => {
      const expectedProductRanges: ProductRange[] = [
        {
          id: '123e4567-e89b-12d3-a456-426614174000',
          name: 'Product Range 1',
          description: 'Product Range 1 description',
          link: 'https://product1.com',
          price: 100.0,
          currency: 'USD',
          isActive: true,
          brandId: '123e4567-e89b-12d3-a456-426614174000',
          brand: mockBrand,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

      const paginationDto: PaginationDto = { page: 1, limit: 10 };
      mockRepository.findAndCount.mockResolvedValue([expectedProductRanges, 1]);

      const result = await service.findAll(paginationDto);

      expect(mockRepository.findAndCount).toHaveBeenCalledWith({
        relations: ['brand'],
        skip: 0,
        take: 10,
        order: { createdAt: 'DESC' },
      });
      expect(result).toEqual({
        data: expectedProductRanges.map((productRange) => ({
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
        })),
        page: 1,
        limit: 10,
        total: 1,
        totalPages: 1,
        hasNext: false,
        hasPrev: false,
      });
    });
  });

  describe('findByBrandId', () => {
    it('should return paginated product ranges for a brand', async () => {
      const brandId = '123e4567-e89b-12d3-a456-426614174000';
      const expectedProductRanges: ProductRange[] = [
        {
          id: '123e4567-e89b-12d3-a456-426614174000',
          name: 'Product Range 1',
          description: 'Product Range 1 description',
          link: 'https://product1.com',
          price: 100.0,
          currency: 'USD',
          isActive: true,
          brandId: brandId,
          brand: mockBrand,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

      const paginationDto: PaginationDto = { page: 1, limit: 10 };
      mockRepository.findAndCount.mockResolvedValue([expectedProductRanges, 1]);

      const result = await service.findByBrandId(brandId, paginationDto);

      expect(mockRepository.findAndCount).toHaveBeenCalledWith({
        where: { brandId },
        relations: ['brand'],
        skip: 0,
        take: 10,
        order: { createdAt: 'DESC' },
      });
      expect(result).toEqual({
        data: expectedProductRanges.map((productRange) => ({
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
        })),
        page: 1,
        limit: 10,
        total: 1,
        totalPages: 1,
        hasNext: false,
        hasPrev: false,
      });
    });
  });

  describe('findOne', () => {
    it('should return a product range when found', async () => {
      const productRangeId = '123e4567-e89b-12d3-a456-426614174000';
      const expectedProductRange: ProductRange = {
        id: productRangeId,
        name: 'Test Product Range',
        description: 'A test product range',
        link: 'https://testproduct.com',
        price: 100.0,
        currency: 'USD',
        isActive: true,
        brandId: '123e4567-e89b-12d3-a456-426614174000',
        brand: mockBrand,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockRepository.findOne.mockResolvedValue(expectedProductRange);

      const result = await service.findOne(productRangeId);

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: productRangeId },
        relations: ['brand'],
      });
      expect(result).toEqual({
        id: expectedProductRange.id,
        name: expectedProductRange.name,
        description: expectedProductRange.description,
        link: expectedProductRange.link,
        price: expectedProductRange.price,
        currency: expectedProductRange.currency,
        isActive: expectedProductRange.isActive,
        brandId: expectedProductRange.brandId,
        createdAt: expectedProductRange.createdAt,
        updatedAt: expectedProductRange.updatedAt,
      });
    });

    it('should throw NotFoundException when product range not found', async () => {
      const productRangeId = '123e4567-e89b-12d3-a456-426614174000';

      mockRepository.findOne.mockResolvedValue(null);

      await expect(service.findOne(productRangeId)).rejects.toThrow(
        NotFoundException,
      );
      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: productRangeId },
        relations: ['brand'],
      });
    });
  });

  describe('update', () => {
    it('should update a product range when found', async () => {
      const productRangeId = '123e4567-e89b-12d3-a456-426614174000';
      const updateProductRangeDto: UpdateProductRangeDto = {
        name: 'Updated Product Range',
        description: 'Updated description',
      };

      const existingProductRange: ProductRange = {
        id: productRangeId,
        name: 'Original Product Range',
        description: 'Original description',
        link: 'https://original.com',
        price: 100.0,
        currency: 'USD',
        isActive: true,
        brandId: '123e4567-e89b-12d3-a456-426614174000',
        brand: mockBrand,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const updatedProductRange: ProductRange = {
        ...existingProductRange,
        ...updateProductRangeDto,
      };

      mockRepository.findOne.mockResolvedValue(existingProductRange);
      mockRepository.save.mockResolvedValue(updatedProductRange);

      const result = await service.update(
        productRangeId,
        updateProductRangeDto,
      );

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: productRangeId },
      });
      expect(mockRepository.save).toHaveBeenCalledWith(updatedProductRange);
      expect(result).toEqual({
        id: updatedProductRange.id,
        name: updatedProductRange.name,
        description: updatedProductRange.description,
        link: updatedProductRange.link,
        price: updatedProductRange.price,
        currency: updatedProductRange.currency,
        isActive: updatedProductRange.isActive,
        brandId: updatedProductRange.brandId,
        createdAt: updatedProductRange.createdAt,
        updatedAt: updatedProductRange.updatedAt,
      });
    });

    it('should throw NotFoundException when product range not found', async () => {
      const productRangeId = '123e4567-e89b-12d3-a456-426614174000';
      const updateProductRangeDto: UpdateProductRangeDto = {
        name: 'Updated Product Range',
      };

      mockRepository.findOne.mockResolvedValue(null);

      await expect(
        service.update(productRangeId, updateProductRangeDto),
      ).rejects.toThrow(NotFoundException);
    });
  });

  describe('remove', () => {
    it('should remove a product range when found', async () => {
      const productRangeId = '123e4567-e89b-12d3-a456-426614174000';
      const existingProductRange: ProductRange = {
        id: productRangeId,
        name: 'Test Product Range',
        description: 'A test product range',
        link: 'https://testproduct.com',
        price: 100.0,
        currency: 'USD',
        isActive: true,
        brandId: '123e4567-e89b-12d3-a456-426614174000',
        brand: mockBrand,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockRepository.findOne.mockResolvedValue(existingProductRange);
      mockRepository.remove.mockResolvedValue(existingProductRange);

      await service.remove(productRangeId);

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: productRangeId },
      });
      expect(mockRepository.remove).toHaveBeenCalledWith(existingProductRange);
    });

    it('should throw NotFoundException when product range not found', async () => {
      const productRangeId = '123e4567-e89b-12d3-a456-426614174000';

      mockRepository.findOne.mockResolvedValue(null);

      await expect(service.remove(productRangeId)).rejects.toThrow(
        NotFoundException,
      );
    });
  });
});

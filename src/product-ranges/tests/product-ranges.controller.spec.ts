import { Test, TestingModule } from '@nestjs/testing';
import { ProductRangesController } from '../product-ranges.controller';
import { ProductRangesService } from '../product-ranges.service';
import { CreateProductRangeDto } from '../dto/create-product-range.dto';
import { UpdateProductRangeDto } from '../dto/update-product-range.dto';
import { ProductRangeResponseDto } from '../dto/product-range-response.dto';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { PaginatedResponseDto } from '../../common/dto/paginated-response.dto';

describe('ProductRangesController', () => {
  let controller: ProductRangesController;

  const mockProductRangesService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findByBrandId: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductRangesController],
      providers: [
        {
          provide: ProductRangesService,
          useValue: mockProductRangesService,
        },
      ],
    }).compile();

    controller = module.get<ProductRangesController>(ProductRangesController);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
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

      const expectedProductRange: ProductRangeResponseDto = {
        id: '123e4567-e89b-12d3-a456-426614174000',
        name: 'Test Product Range',
        description: 'A test product range',
        link: 'https://testproduct.com',
        price: 100.0,
        currency: 'USD',
        isActive: true,
        brandId: '123e4567-e89b-12d3-a456-426614174000',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockProductRangesService.create.mockResolvedValue(expectedProductRange);

      const result = await controller.create(createProductRangeDto);

      expect(mockProductRangesService.create).toHaveBeenCalledWith(
        createProductRangeDto,
      );
      expect(result).toEqual(expectedProductRange);
    });
  });

  describe('findAll', () => {
    it('should return paginated product ranges', async () => {
      const paginationDto: PaginationDto = { page: 1, limit: 10 };
      const expectedResponse: PaginatedResponseDto<ProductRangeResponseDto> = {
        data: [
          {
            id: '123e4567-e89b-12d3-a456-426614174000',
            name: 'Product Range 1',
            description: 'Product Range 1 description',
            link: 'https://product1.com',
            price: 100.0,
            currency: 'USD',
            isActive: true,
            brandId: '123e4567-e89b-12d3-a456-426614174000',
            createdAt: new Date(),
            updatedAt: new Date(),
          },
        ],
        page: 1,
        limit: 10,
        total: 1,
        totalPages: 1,
        hasNext: false,
        hasPrev: false,
      };

      mockProductRangesService.findAll.mockResolvedValue(expectedResponse);

      const result = await controller.findAll(paginationDto);

      expect(mockProductRangesService.findAll).toHaveBeenCalledWith(
        paginationDto,
      );
      expect(result).toEqual(expectedResponse);
    });
  });

  describe('findByBrandId', () => {
    it('should return paginated product ranges for a brand', async () => {
      const brandId = '123e4567-e89b-12d3-a456-426614174000';
      const paginationDto: PaginationDto = { page: 1, limit: 10 };
      const expectedResponse: PaginatedResponseDto<ProductRangeResponseDto> = {
        data: [
          {
            id: '123e4567-e89b-12d3-a456-426614174000',
            name: 'Product Range 1',
            description: 'Product Range 1 description',
            link: 'https://product1.com',
            price: 100.0,
            currency: 'USD',
            isActive: true,
            brandId: brandId,
            createdAt: new Date(),
            updatedAt: new Date(),
          },
        ],
        page: 1,
        limit: 10,
        total: 1,
        totalPages: 1,
        hasNext: false,
        hasPrev: false,
      };

      mockProductRangesService.findByBrandId.mockResolvedValue(
        expectedResponse,
      );

      const result = await controller.findByBrandId(brandId, paginationDto);

      expect(mockProductRangesService.findByBrandId).toHaveBeenCalledWith(
        brandId,
        paginationDto,
      );
      expect(result).toEqual(expectedResponse);
    });
  });

  describe('findOne', () => {
    it('should return a product range when found', async () => {
      const productRangeId = '123e4567-e89b-12d3-a456-426614174000';
      const expectedProductRange: ProductRangeResponseDto = {
        id: productRangeId,
        name: 'Test Product Range',
        description: 'A test product range',
        link: 'https://testproduct.com',
        price: 100.0,
        currency: 'USD',
        isActive: true,
        brandId: '123e4567-e89b-12d3-a456-426614174000',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockProductRangesService.findOne.mockResolvedValue(expectedProductRange);

      const result = await controller.findOne(productRangeId);

      expect(mockProductRangesService.findOne).toHaveBeenCalledWith(
        productRangeId,
      );
      expect(result).toEqual(expectedProductRange);
    });
  });

  describe('update', () => {
    it('should update a product range when found', async () => {
      const productRangeId = '123e4567-e89b-12d3-a456-426614174000';
      const updateProductRangeDto: UpdateProductRangeDto = {
        name: 'Updated Product Range',
        description: 'Updated description',
      };

      const expectedProductRange: ProductRangeResponseDto = {
        id: productRangeId,
        name: 'Updated Product Range',
        description: 'Updated description',
        link: 'https://testproduct.com',
        price: 100.0,
        currency: 'USD',
        isActive: true,
        brandId: '123e4567-e89b-12d3-a456-426614174000',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockProductRangesService.update.mockResolvedValue(expectedProductRange);

      const result = await controller.update(
        productRangeId,
        updateProductRangeDto,
      );

      expect(mockProductRangesService.update).toHaveBeenCalledWith(
        productRangeId,
        updateProductRangeDto,
      );
      expect(result).toEqual(expectedProductRange);
    });
  });

  describe('remove', () => {
    it('should remove a product range when found', async () => {
      const productRangeId = '123e4567-e89b-12d3-a456-426614174000';

      mockProductRangesService.remove.mockResolvedValue(undefined);

      await controller.remove(productRangeId);

      expect(mockProductRangesService.remove).toHaveBeenCalledWith(
        productRangeId,
      );
    });
  });
});

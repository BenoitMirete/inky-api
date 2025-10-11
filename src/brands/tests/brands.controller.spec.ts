import { Test, TestingModule } from '@nestjs/testing';
import { BrandsController } from '../brands.controller';
import { BrandsService } from '../brands.service';
import { Brand } from '../entities/brand.entity';
import { CreateBrandDto } from '../dto/create-brand.dto';
import { UpdateBrandDto } from '../dto/update-brand.dto';

describe('BrandsController', () => {
  let controller: BrandsController;

  const mockBrand: Brand = {
    id: '123e4567-e89b-12d3-a456-426614174000',
    name: 'Test Brand',
    link: 'https://testbrand.com',
    description: 'A test brand',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockBrandsService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BrandsController],
      providers: [
        {
          provide: BrandsService,
          useValue: mockBrandsService,
        },
      ],
    }).compile();

    controller = module.get<BrandsController>(BrandsController);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a new brand', async () => {
      const createBrandDto: CreateBrandDto = {
        name: 'Test Brand',
        link: 'https://testbrand.com',
        description: 'A test brand',
      };

      mockBrandsService.create.mockResolvedValue(mockBrand);

      const result = await controller.create(createBrandDto);

      expect(mockBrandsService.create).toHaveBeenCalledWith(createBrandDto);
      expect(result).toEqual(mockBrand);
    });
  });

  describe('findAll', () => {
    it('should return an array of brands', async () => {
      const mockBrands: Brand[] = [mockBrand];

      mockBrandsService.findAll.mockResolvedValue(mockBrands);

      const result = await controller.findAll();

      expect(mockBrandsService.findAll).toHaveBeenCalled();
      expect(result).toEqual(mockBrands);
    });
  });

  describe('findOne', () => {
    it('should return a brand by id', async () => {
      const brandId = '123e4567-e89b-12d3-a456-426614174000';

      mockBrandsService.findOne.mockResolvedValue(mockBrand);

      const result = await controller.findOne(brandId);

      expect(mockBrandsService.findOne).toHaveBeenCalledWith(brandId);
      expect(result).toEqual(mockBrand);
    });
  });

  describe('update', () => {
    it('should update a brand', async () => {
      const brandId = '123e4567-e89b-12d3-a456-426614174000';
      const updateBrandDto: UpdateBrandDto = {
        name: 'Updated Brand',
        description: 'Updated description',
      };

      const updatedBrand: Brand = {
        ...mockBrand,
        ...updateBrandDto,
      };

      mockBrandsService.update.mockResolvedValue(updatedBrand);

      const result = await controller.update(brandId, updateBrandDto);

      expect(mockBrandsService.update).toHaveBeenCalledWith(
        brandId,
        updateBrandDto,
      );
      expect(result).toEqual(updatedBrand);
    });
  });

  describe('remove', () => {
    it('should remove a brand', async () => {
      const brandId = '123e4567-e89b-12d3-a456-426614174000';

      mockBrandsService.remove.mockResolvedValue(undefined);

      await controller.remove(brandId);

      expect(mockBrandsService.remove).toHaveBeenCalledWith(brandId);
    });
  });
});

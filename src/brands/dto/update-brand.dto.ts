import { PartialType } from '@nestjs/mapped-types';
import { CreateBrandDto } from './create-brand.dto';

/**
 * DTO for updating an existing brand
 */
export class UpdateBrandDto extends PartialType(CreateBrandDto) {}

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Brand } from '../entities/brand.entity';
import { Repository } from 'typeorm';
import { CreateBrandDto, SearchBrandsByDto, UpdateBrandDto } from '../dtos';
import { ErrorHandlerService } from 'src/common/services/error-handler.service';
import { DateHelper } from 'src/common/helpers/change-date.helper';

@Injectable()
export class BrandsService {
  constructor(
    @InjectRepository(Brand)
    private readonly brandsRepo: Repository<Brand>,
    private readonly errorHandler: ErrorHandlerService,
  ) {}

  public async create(dto: CreateBrandDto): Promise<Brand> {
    try {
      const newBrand: Brand = this.brandsRepo.create(dto);
      return await this.brandsRepo.save({
        ...newBrand,
        createdAt: new Date(),
      });
    } catch (error) {
      this.errorHandler.handle(error, 'BrandsService.create');
    }
  }

  public async find(searchBrandsByDto: SearchBrandsByDto) {
    try {
      const {
        limit = 10,
        skip = 0,
        name,
        is_active = true,
      } = searchBrandsByDto;

      const qb = this.brandsRepo
        .createQueryBuilder('brands')
        .select([
          'brands.id AS id',
          'brands.name AS name',
          'brands.is_active AS is_active',
          'brands.created_at AS created_at',
          'brands.updated_at AS updated_at',
        ]);

      qb.where('brands.is_active = :is_active', { is_active });

      if (name) {
        qb.andWhere('brands.name ILIKE :name', { name: `%${name}%` });
      }

      const total = await qb.getCount();

      const data = await qb
        .orderBy('brands.created_at', 'DESC')
        .limit(limit)
        .offset(skip)
        .getRawMany();

      return {
        data,
        meta: {
          total,
          limit,
          skip,
        },
      };
    } catch (error) {
      this.errorHandler.handle(error, 'BrandsService.find');
    }
  }

  public async findOne(brand_id: string) {
    try {
      const qb = this.brandsRepo
        .createQueryBuilder('brands')
        .select([
          'brands.id AS id',
          'brands.name AS name',
          'brands.is_active AS is_active',
          'brands.created_at AS created_at',
          'brands.updated_at AS updated_at',
        ]);

      qb.where('brands.id = :brand_id', { brand_id: brand_id });

      const brand = await qb.getRawOne();
      if (!brand) throw new NotFoundException('Brand was not found');
      return brand;
    } catch (error) {
      this.errorHandler.handle(error, 'BrandsService.findOne');
    }
  }

  public async edit(brand_id: string, updateBrandDto: UpdateBrandDto) {
    try {
      const brand = await this.brandsRepo.preload({ id: brand_id });
      if (!brand) throw new NotFoundException('Brand not found');
      return await this.brandsRepo.save({
        ...brand,
        ...updateBrandDto,
        deletedAt: DateHelper.nowHondurasISO(new Date()),
        updatedAt: DateHelper.nowHondurasISO(new Date()),
      });
    } catch (error) {
      this.errorHandler.handle(error, 'ProductsService.edit');
    }
  }

  public async delete(brand_id: string) {
    try {
      const brand = await this.brandsRepo.preload({ id: brand_id });
      if (!brand) throw new NotFoundException('brand not found');
      return await this.brandsRepo.save({
        ...brand,
        isActive: false,
        deletedAt: DateHelper.nowHondurasISO(new Date()),
        updatedAt: DateHelper.nowHondurasISO(new Date()),
      });
    } catch (error) {
      this.errorHandler.handle(error, 'BrandService.delete');
    }
  }

  public async reactivate(brand_id: string) {
    try {
      const brand = await this.brandsRepo.preload({ id: brand_id });
      if (!brand) throw new NotFoundException('Brand not found');
      return await this.brandsRepo.save({
        ...brand,
        isActive: true,
        deletedAt: null,
        updatedAt: DateHelper.nowHondurasISO(new Date()),
      });
    } catch (error) {
      this.errorHandler.handle(error, 'BrandService.reactivate');
    }
  }
}

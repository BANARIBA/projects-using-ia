import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from '../entities/product.entity';
import { Repository } from 'typeorm';
import {
  CreateProductDto,
  SearchProductsByDto,
  UpdateProductDto,
} from '../dtos';
import { Brand } from '../entities/brand.entity';
import { ErrorHandlerService } from 'src/common/services/error-handler.service';
import { DateHelper } from 'src/common/helpers/change-date.helper';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productsRepo: Repository<Product>,
    @InjectRepository(Brand)
    private readonly brandsRepo: Repository<Brand>,
    private readonly errorHandler: ErrorHandlerService,
  ) {}

  public async create(dto: CreateProductDto): Promise<Product> {
    try {
      const { brand_id, ...restDto } = dto;
      const existsBrand: Brand | null = await this.brandsRepo.findOne({
        where: { id: brand_id },
      });
      if (!existsBrand) throw new NotFoundException('Marca no encontrada');
      const newProduct: Product = this.productsRepo.create({
        ...restDto,
        brand: existsBrand,
        createdAt: new Date(),
      });
      return await this.productsRepo.save(newProduct);
    } catch (error) {
      this.errorHandler.handle(error, 'ProductsService.create');
    }
  }

  public async find(searchProductsByDto: SearchProductsByDto) {
    try {
      const {
        limit = 10,
        skip = 0,
        name,
        slug,
        gender,
        size,
        brand_id,
        minPrice,
        maxPrice,
      } = searchProductsByDto;

      const qb = this.productsRepo
        .createQueryBuilder('products')
        .innerJoin('products.brand', 'brands')
        .select([
          'products.id AS id',
          'products.name AS name',
          'products.description AS description',
          'products.price AS price',
          'products.slug AS slug',
          'products.stock AS stock',
          'products.sizes AS sizes',
          'products.gender AS gender',
          'products.is_active AS is_active',
          'products.created_at AS created_at',
          'brands.id AS brand_id',
          'brands.name AS brand_name',
        ])
        .where('products.is_active = :isActive', { isActive: true });

      // Filtros opcionales dinámicos
      if (name) {
        qb.andWhere('products.name ILIKE :name', { name: `%${name}%` });
      }

      if (slug) {
        qb.andWhere('products.slug ILIKE :slug', { slug: `%${slug}%` });
      }

      if (gender) {
        qb.andWhere('products.gender ILIKE :gender', { gender });
      }

      if (brand_id) {
        qb.andWhere('brands.id = :brand_id', { brand_id });
      }

      if (size) {
        // Busca dentro de la columna array (text[]) de PostgreSQL
        qb.andWhere(':size = ANY(products.sizes)', { size });
      }

      if (minPrice !== undefined) {
        qb.andWhere('products.price >= :minPrice', { minPrice });
      }

      if (maxPrice !== undefined) {
        qb.andWhere('products.price <= :maxPrice', { maxPrice });
      }

      // Total de registros que coinciden con los filtros (antes de paginar)
      const total = await qb.getCount();

      // Ordenamiento y paginación
      const data = await qb
        .orderBy('products.created_at', 'DESC')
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
      this.errorHandler.handle(error, 'ProductsService.find');
    }
  }

  public async findOne(product_id: string): Promise<Product> {
    try {
      const qb = this.productsRepo.createQueryBuilder('products');
      qb.innerJoin('products.brand', 'brands');
      qb.select([
        'products.id AS id',
        'products.name AS name',
        'products.description AS description',
        'products.price AS price',
        'products.slug AS slug',
        'products.stock AS stock',
        'products.sizes AS sizes',
        'products.gender AS gender',
        'products.is_active AS is_active',
        'products.created_at AS created_at',
        'brands.id AS brand_id',
        'brands.name AS brand_name',
      ]);
      qb.where('products.id =:product_id', { product_id: product_id });
      const product = await qb.getRawOne();
      if (!product) throw new NotFoundException('Product not found');
      return product;
    } catch (error) {
      this.errorHandler.handle(error, 'ProductsService.create');
    }
  }

  public async edit(product_id: string, updateProductDto: UpdateProductDto) {
    try {
      const product = await this.productsRepo.preload({ id: product_id });
      if (!product) throw new NotFoundException('Product not found');
      const existsBrand: Brand | null = await this.brandsRepo.findOne({
        where: { id: updateProductDto.brand_id },
      });
      if (!existsBrand) throw new NotFoundException('Marca no encontrada');
      return await this.productsRepo.save({
        ...product,
        ...updateProductDto,
        brand: existsBrand,
        isActive: false,
        deletedAt: DateHelper.nowHondurasISO(new Date()),
        updatedAt: DateHelper.nowHondurasISO(new Date()),
      });
    } catch (error) {
      this.errorHandler.handle(error, 'ProductsService.create');
    }
  }

  public async delete(product_id: string) {
    try {
      const product = await this.productsRepo.preload({ id: product_id });
      if (!product) throw new NotFoundException('Product not found');
      return await this.productsRepo.save({
        ...product,
        isActive: false,
        deletedAt: DateHelper.nowHondurasISO(new Date()),
        updatedAt: DateHelper.nowHondurasISO(new Date()),
      });
    } catch (error) {
      this.errorHandler.handle(error, 'ProductsService.create');
    }
  }

  public async reactivate(product_id: string) {
    try {
      const product = await this.productsRepo.preload({ id: product_id });
      if (!product) throw new NotFoundException('Product not found');
      return await this.productsRepo.save({
        ...product,
        isActive: true,
        deletedAt: null,
        updatedAt: DateHelper.nowHondurasISO(new Date()),
      });
    } catch (error) {
      this.errorHandler.handle(error, 'ProductsService.create');
    }
  }
}

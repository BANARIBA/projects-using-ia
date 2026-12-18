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
import { ProductImage } from '../entities/product-image.entity';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productsRepo: Repository<Product>,
    @InjectRepository(ProductImage)
    private readonly productImagesRepo: Repository<ProductImage>,
    @InjectRepository(Brand)
    private readonly brandsRepo: Repository<Brand>,
    private readonly errorHandler: ErrorHandlerService,
  ) {}

  public async create(dto: CreateProductDto): Promise<Product> {
    try {
      const { brand_id, images = [], ...restDto } = dto;
      const existsBrand: Brand | null = await this.brandsRepo.findOne({
        where: { id: brand_id },
      });
      if (!existsBrand) throw new NotFoundException('Marca no encontrada');
      const newProduct: Product = this.productsRepo.create({
        ...restDto,
        brand: existsBrand,
        createdAt: new Date(),
        images: images.map((image) =>
          this.productImagesRepo.create({ url: image }),
        ),
      });
      const saved = await this.productsRepo.save(newProduct);
      return saved;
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
        is_active = true,
      } = searchProductsByDto;

      const qb = this.productsRepo
        .createQueryBuilder('products')
        .innerJoinAndSelect('products.brand', 'brands')
        .leftJoinAndSelect('products.images', 'images')
        // Opcional: selecciona solo los campos que necesitas (sin usar AS)
        .select([
          'products.id',
          'products.name',
          'products.description',
          'products.price',
          'products.slug',
          'products.stock',
          'products.sizes',
          'products.gender',
          'products.isActive',
          'products.createdAt',
          'brands.id',
          'brands.name',
          'images.id',
          'images.url',
        ])
        .where('products.isActive = :is_active', { is_active });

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
        qb.andWhere(':size = ANY(products.sizes)', { size });
      }

      if (minPrice !== undefined) {
        qb.andWhere('products.price >= :minPrice', { minPrice });
      }

      if (maxPrice !== undefined) {
        qb.andWhere('products.price <= :maxPrice', { maxPrice });
      }

      // getManyAndCount() devuelve [data, total] en una sola llamada
      const [data, total] = await qb
        .orderBy('products.createdAt', 'DESC')
        .take(limit) // IMPORTANTE: usar take/skip en lugar de limit/offset
        .skip(skip)
        .getManyAndCount();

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
      const product = await this.productsRepo
        .createQueryBuilder('products')
        .innerJoinAndSelect('products.brand', 'brands')
        .leftJoinAndSelect('products.images', 'images')
        .select([
          'products.id',
          'products.name',
          'products.description',
          'products.price',
          'products.slug',
          'products.stock',
          'products.sizes',
          'products.gender',
          'products.isActive',
          'products.createdAt',
          'brands.id',
          'brands.name',
          'images.id',
          'images.url',
        ])
        .where('products.id = :product_id', { product_id })
        .getOne();

      if (!product) throw new NotFoundException('Product not found');
      return product;
    } catch (error) {
      this.errorHandler.handle(error, 'ProductsService.findOne');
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
        deletedAt: DateHelper.nowHondurasISO(new Date()),
        updatedAt: DateHelper.nowHondurasISO(new Date()),
      });
    } catch (error) {
      this.errorHandler.handle(error, 'ProductsService.edit');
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
      this.errorHandler.handle(error, 'ProductsService.delete');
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
      this.errorHandler.handle(error, 'ProductsService.reactivate');
    }
  }
}

import { Module } from '@nestjs/common';
import { BrandsController } from './controllers/brands.controller';
import { ProductsController } from './controllers/products.controller';
import { BrandsService } from './services/brands.service';
import { ProductsService } from './services/products.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Brand } from './entities/brand.entity';
import { Product } from './entities/product.entity';
import { CommonModule } from 'src/common/common.module';
import { ProductImage } from './entities/product-image.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Brand, Product, ProductImage]),
    CommonModule,
  ],
  controllers: [BrandsController, ProductsController],
  providers: [BrandsService, ProductsService],
})
export class ProductsModule {}

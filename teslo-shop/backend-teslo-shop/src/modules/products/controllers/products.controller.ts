import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import {
  CreateProductDto,
  SearchProductsByDto,
  UpdateProductDto,
} from '../dtos';
import { ProductsService } from '../services/products.service';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsSrv: ProductsService) {}

  @Post('')
  public create(@Body() createProductDto: CreateProductDto) {
    return this.productsSrv.create(createProductDto);
  }

  @Get('')
  public find(@Query() searchProductsByDto: SearchProductsByDto) {
    return this.productsSrv.find(searchProductsByDto);
  }

  @Get(':product_id')
  public findOne(@Param('product_id', ParseUUIDPipe) product_id: string) {
    return this.productsSrv.findOne(product_id);
  }

  @Patch(':product_id')
  public edit(
    @Param('product_id', ParseUUIDPipe) product_id: string,
    @Body() updateProductDto: UpdateProductDto,
  ) {
    return this.productsSrv.edit(product_id, updateProductDto);
  }

  @Delete(':product_id')
  public delete(@Param('product_id', ParseUUIDPipe) product_id: string) {
    return this.productsSrv.delete(product_id);
  }

  @Patch(':product_id/reactivate')
  public reactivate(@Param('product_id', ParseUUIDPipe) product_id: string) {
    return this.productsSrv.reactivate(product_id);
  }
}

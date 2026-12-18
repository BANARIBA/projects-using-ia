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
import { CreateBrandDto, SearchBrandsByDto, UpdateBrandDto } from '../dtos';
import { BrandsService } from '../services/brands.service';

@Controller('brands')
export class BrandsController {
  constructor(private readonly brandsSrv: BrandsService) {}

  @Post('')
  public create(@Body() createBrandDto: CreateBrandDto) {
    return this.brandsSrv.create(createBrandDto);
  }

  @Get('')
  public find(@Query() searchBrandsByDto: SearchBrandsByDto) {
    return this.brandsSrv.find(searchBrandsByDto);
  }

  @Get(':brand_id')
  public findOne(@Param('brand_id', ParseUUIDPipe) brand_id: string) {
    return this.brandsSrv.findOne(brand_id);
  }

  @Patch(':brand_id')
  public edit(
    @Param('brand_id', ParseUUIDPipe) brand_id: string,
    @Body() updateBrandDto: UpdateBrandDto,
  ) {
    return this.brandsSrv.edit(brand_id, updateBrandDto);
  }

  @Delete(':brand_id')
  public delete(@Param('brand_id', ParseUUIDPipe) brand_id: string) {
    return this.brandsSrv.delete(brand_id);
  }

  @Patch(':brand_id/reactivate')
  public reactivate(@Param('brand_id', ParseUUIDPipe) brand_id: string) {
    return this.brandsSrv.reactivate(brand_id);
  }
}

import { Body, Controller, Post } from '@nestjs/common';
import { CreateBrandDto } from '../dtos';
import { BrandsService } from '../services/brands.service';

@Controller('brands')
export class BrandsController {
  constructor(private readonly brandsSrv: BrandsService) {}

  @Post('')
  public create(@Body() createBrandDto: CreateBrandDto) {
    return this.brandsSrv.create(createBrandDto);
  }
}

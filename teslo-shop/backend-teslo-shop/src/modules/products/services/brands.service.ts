import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Brand } from '../entities/brand.entity';
import { Repository } from 'typeorm';
import { CreateBrandDto } from '../dtos';

@Injectable()
export class BrandsService {

    constructor (
        @InjectRepository(Brand)
        private readonly brandsRepo: Repository<Brand>,
    ) {}

    public async create(dto: CreateBrandDto): Promise<Brand> {
        const newBrand: Brand = this.brandsRepo.create(dto);
        return await this.brandsRepo.save(newBrand);
    }
}

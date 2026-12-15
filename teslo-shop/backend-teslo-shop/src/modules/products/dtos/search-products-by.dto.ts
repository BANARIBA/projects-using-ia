import { Type } from 'class-transformer';
import { IsNumber, IsOptional, IsString, IsUUID, Min } from 'class-validator';
import { PaginationDto } from 'src/common/dtos';

export class SearchProductsByDto extends PaginationDto {
  @IsOptional()
  @IsString()
  public name?: string;

  @IsOptional()
  @IsString()
  public slug?: string;

  @IsOptional()
  @IsString()
  public gender?: string;

  @IsOptional()
  @IsString()
  public size?: string;

  @IsOptional()
  @IsUUID()
  public brand_id?: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  public minPrice?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  public maxPrice?: number;
}
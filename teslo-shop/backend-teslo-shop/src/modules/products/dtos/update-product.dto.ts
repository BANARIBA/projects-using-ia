import {
  IsArray,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  MinLength,
} from 'class-validator';

export class UpdateProductDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(1)
  public name: string;

  @IsNumber()
  @IsPositive()
  @IsOptional()
  public price?: number;

  @IsString()
  @IsOptional()
  public description?: string;

  @IsString()
  @IsOptional()
  public slug?: string;

  @IsInt()
  @IsPositive()
  @IsOptional()
  public stock?: number;

  @IsString({ each: true })
  @IsArray()
  @IsOptional()
  public sizes: string[];

  @IsIn(['men', 'women', 'kid', 'unisex'])
  @IsOptional()
  public gender: string;

  @IsString()
  @IsNotEmpty()
  public brand_id: string;

  @IsString({ each: true })
  @IsArray()
  @IsOptional()
  public tags: string[];
}

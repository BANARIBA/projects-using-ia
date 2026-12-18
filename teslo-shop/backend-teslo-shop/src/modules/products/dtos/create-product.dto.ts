import { IsArray, IsIn, IsInt, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString, MinLength } from "class-validator";

export class CreateProductDto {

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
    public sizes: string[];

    @IsIn(['men', 'women', 'kid', 'unisex'])
    public gender: string;

    @IsString()
    @IsNotEmpty()
    public brand_id: string;

    @IsOptional()
    @IsString({ each: true })
    @IsArray()
    public tags: string[];

    @IsOptional()
    @IsString({ each: true })
    @IsArray()
    public images?: string[];
}
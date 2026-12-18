import { IsOptional, IsString, MinLength } from 'class-validator';

export class UpdateBrandDto {
  @IsString()
  @IsOptional()
  @MinLength(1)
  public name: string;
}

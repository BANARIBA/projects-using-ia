import { IsOptional, IsString } from "class-validator";

export class GenerateImageDto {

    @IsString()
    public readonly prompt: string;

    @IsString()
    @IsOptional()
    public readonly originalImage?: string;

    @IsString()
    @IsOptional()
    public readonly maskImage?: string;
}
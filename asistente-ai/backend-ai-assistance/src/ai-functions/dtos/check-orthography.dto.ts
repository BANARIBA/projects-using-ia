import { IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";

export class CheckOrthographyDto {
    @IsString()
    @IsNotEmpty()
    public readonly prompt: string;

    @IsOptional()
    @IsNumber()
    public readonly max_tokens?: number;
}
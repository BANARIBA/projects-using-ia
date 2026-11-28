import { IsNotEmpty, IsString, MinLength } from "class-validator";

export class GenerateTranslationDto {
    @IsNotEmpty()
    @IsString()
    @MinLength(3)
    public prompt: string;
    @IsNotEmpty()
    @IsString()
    @MinLength(1)
    public lang: string;
}
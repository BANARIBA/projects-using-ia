import { IsNotEmpty, IsOptional, IsString, MinLength } from "class-validator";

export class GenerateTextToAudioDto {
    @IsNotEmpty()
    @IsString()
    @MinLength(3)
    public prompt: string;

    @IsOptional()
    @IsString()
    @MinLength(3)
    public voice: string;
}
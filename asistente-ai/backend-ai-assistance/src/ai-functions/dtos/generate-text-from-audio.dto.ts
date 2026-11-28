import { IsOptional, IsString } from "class-validator";

export class GenerateTextFromAudioDto {
    @IsString()
    @IsOptional()
    public readonly prompt: string;
}
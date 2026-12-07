import { IsString } from "class-validator";

export class CreateImageVariationDto {
    @IsString()
    public readonly baseImage: string;
}
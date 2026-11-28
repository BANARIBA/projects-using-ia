import { IsString } from "class-validator";

export class ProVsConDiscusserDto {
    @IsString()
    readonly prompt: string;

}
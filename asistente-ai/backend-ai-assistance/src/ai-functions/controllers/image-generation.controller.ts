import { Body, Controller, Get, HttpStatus, Param, Post, Res } from '@nestjs/common';
import { ImageGenerationService } from '../services/image-generation.service';
import { CreateImageVariationDto, GenerateImageDto } from '../dtos';
import type { Response } from 'express';

@Controller('image-generation')
export class ImageGenerationController {

    constructor (
        private readonly imageGenerationService: ImageGenerationService
    ) {}

    @Post('generate-image')
    public generateImage (
        @Body() generateImageDto: GenerateImageDto,
    ) {
        return this.imageGenerationService.generateImage(generateImageDto);
    }

    @Post('generate-variation-image')
    public generateVariationImage (
        @Body() createImageVariationDto: CreateImageVariationDto,
    ) {
        return this.imageGenerationService.generateVariationImage(createImageVariationDto);
    }

    @Get('generate-image/:fileId')
    public getGeneratedImage (
        @Param('fileId') fileId: string,
        @Res() res: Response,
    ) {
        const filePath: string =  this.imageGenerationService.getImage(fileId);
        res.setHeader('Content-Type', 'image/png');
        res.status(HttpStatus.OK);
        res.sendFile(filePath);
    }
}

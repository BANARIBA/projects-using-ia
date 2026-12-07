import fs from 'node:fs';
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { OpenAiService } from '../../common/services/open-ai/open-ai.service';
import { CreateImageVariationDto, GenerateImageDto } from '../dtos';
import { downloadBase64ImageAsPng, downloadImage, getImagePath } from '../utils/download-image.util';
import { toFile } from 'openai';

@Injectable()
export class ImageGenerationService {
    private readonly baseUrl: string = process.env.PUBLIC_BASE_URL ?? 'http://localhost:3000';
    constructor(private readonly openAIService: OpenAiService) { }

    async generateImage(dto: GenerateImageDto) {
        
        // Si entra al if, es pura generacion de imagenes, si no es que quiero editar una imagen existente
        if (!dto.originalImage || !dto.maskImage) {
            const response = await this.openAIService.clientOpenAI.images.generate({
                model: 'gpt-image-2.6-flare',
                prompt: dto.prompt,
                n: 1,
                size: '1024x1024',
                quality: 'auto',
            });
            const image = response.data?.[0];
            if (!image?.b64_json) {
                throw new BadRequestException('OpenAI no devolvió la imagen');
            }
            const { filename, localPath } = await downloadImage(image.b64_json);
            return {
                url: `${this.baseUrl}/api/image-generation/generate-image/${filename}`,
                localPath,
                revised_prompt: image.revised_prompt,
            };
        }
        // Si llegamos aqui es que queremos editar una imagen existente
        const pngImagePath = await downloadImage(dto.originalImage);
        const maskPath = await downloadBase64ImageAsPng(dto.maskImage);
        const response = await this.openAIService.clientOpenAI.images.edit({
            model: 'gpt-image-2.6-flare',
            prompt: dto.prompt,
            image: fs.createReadStream(pngImagePath.localPath),
            mask: fs.createReadStream(maskPath),
            n: 1,
            size: '1024x1024',
            quality: 'auto',
        });
        const image = response.data?.[0];
        if (!image?.b64_json) {
            throw new BadRequestException('OpenAI no devolvió la imagen editada');
        }
        const { filename, localPath } = await downloadImage(image.b64_json);
        return {
            url: `${this.baseUrl}/api/image-generation/generate-image/${filename}`,
            localPath,
            revised_prompt: image.revised_prompt,
        };
    }

    public async generateVariationImage(createImageVariationDto: CreateImageVariationDto) {

        // llamamos al endpoint localhost:3000/api/image-generation/generate-image/*.png para obtener la imagen
        const responseOriginal = await fetch(createImageVariationDto.baseImage);
        if (!responseOriginal.ok) {
            throw new BadRequestException('No se pudo obtener la imagen original');
        }

        const originalBuffer = Buffer.from(await responseOriginal.arrayBuffer());
        const imageFile = await toFile(
            originalBuffer,
            'original.png',
            { type: 'image/png' },
            );
        const response = await this.openAIService.clientOpenAI.images.edit({
            model: 'gpt-image-1-mini',
            prompt:
            'Genera una variación creativa. Mantén el estilo y el sujeto principal, pero cambia la composición o algunos detalles.',
            image: imageFile,
            quality: 'low',
            size: '1024x1024',
        });
        // Guardamos la variacion
        const image = response.data?.[0];
        if (!image?.b64_json) {
            throw new BadRequestException('OpenAI no devolvió la imagen editada');
        }
        const { filename: fileNameVariation, localPath: localPathVariation } = await downloadImage(image.b64_json);

        return {
            url: `${this.baseUrl}/api/image-generation/generate-image/${fileNameVariation}`,
            localPath: localPathVariation,
            revised_prompt: image.revised_prompt,
        }
    }

    public getImage(fileId: string): string {
        const localImagePath = getImagePath(fileId);
        if (!fs.existsSync(localImagePath)) throw new NotFoundException('Imagen no encontrada');
        return localImagePath;
    }
}
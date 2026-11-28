import { type Response } from 'express';
import { Body, Controller, Get, HttpStatus, Param, Post, Res } from '@nestjs/common';
import { TextToAudioService } from '../services/text-to-audio.service';
import { GenerateTextToAudioDto } from '../dtos';

@Controller('text-to-audio')
export class TextToAudioController {

    constructor(private readonly textToAudioService: TextToAudioService) { }

    @Post('generate-audio')
    public async generateTextToAudio(
        @Body() generateTextToAudioDto: GenerateTextToAudioDto,
        @Res() res: Response,
    ) {
        const filePath = await this.textToAudioService.generateTextToAudio(generateTextToAudioDto);
        res.setHeader('Content-Type', 'audio/mp3');
        res.status(HttpStatus.OK);
        res.sendFile(filePath);
    }

    @Get('get-audio/:id')
    public async getTextToAudio(
        @Res() res: Response,
        @Param('id') id: string
    ) {
        const filePath = await this.textToAudioService.getAudio(id);
        res.setHeader('Content-Type', 'audio/mp3');
        res.status(HttpStatus.OK);
        res.sendFile(filePath);
    }
}

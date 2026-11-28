import * as fs from 'node:fs';
import { Injectable } from '@nestjs/common';
import { OpenAiService } from '../../common/services/open-ai/open-ai.service';
import { GenerateTextFromAudioDto } from '../dtos';

@Injectable()
export class AudioToTextService {

    constructor(
        private readonly openAIService: OpenAiService,
    ) { }

    public async generateText(audioFile: Express.Multer.File, generateTextFromAudioDto: GenerateTextFromAudioDto) {
        const response = await this.openAIService.clientOpenAI.audio.transcriptions.create({
            model: 'whisper-1',
            file: fs.createReadStream(audioFile.path),
            prompt: generateTextFromAudioDto.prompt, // mismo idioma del audio
            language: 'es',
            response_format: 'verbose_json',
        });
        return response;
    }
}

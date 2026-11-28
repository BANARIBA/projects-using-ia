import path from 'node:path';
import fs from 'node:fs';
import * as crypto from 'crypto';
import { Injectable, NotFoundException } from '@nestjs/common';
import { GenerateTextToAudioDto } from '../dtos';
import { OpenAiService } from '../../common/services/open-ai/open-ai.service';

@Injectable()
export class TextToAudioService {

    constructor(private readonly openAIService: OpenAiService) { }

    public async generateTextToAudio(generateTextToAudioDto: GenerateTextToAudioDto) {
        const voices = {
            'nova': 'nova',
            'alloy': 'alloy',
            'ash': 'ash',
            'ballad': 'ballad',
            'coral': 'coral',
            'echo': 'echo',
            'fable': 'fable',
            'onyx': 'onyx',
            'sage': 'sage',
        };
        const selectedVoice = voices[generateTextToAudioDto.voice as keyof typeof voices] ?? 'nova';
        const folderPath = path.resolve(__dirname, '../../../generation/audios');
        const audioUUID = crypto.randomUUID();
        const speechFile = path.resolve(`${folderPath}/${audioUUID}.mp3`);
        fs.mkdirSync(folderPath, { recursive: true });
        const mp3 = await this.openAIService.clientOpenAI.audio.speech.create({
            model: 'tts-1',
            voice: selectedVoice,
            input: generateTextToAudioDto.prompt,
            response_format: 'mp3',
        });

        const buffer = Buffer.from(await mp3.arrayBuffer());
        fs.writeFileSync(speechFile, buffer);
        return speechFile;
    }

    public async getAudio(id: string) {
        const filePath = path.resolve(__dirname, '../../../generation/audios/', `${id}.mp3`);
        const wasFound = fs.existsSync(filePath);
        if (!wasFound) throw new NotFoundException('File Not Found');
        return filePath;
    }
}

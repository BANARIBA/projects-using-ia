import { Injectable } from '@nestjs/common';
import { OpenAiService } from '../../common/services/open-ai/open-ai.service';
import { GenerateTranslationDto } from '../dtos';

@Injectable()
export class TranslateService {

    constructor(
        private readonly openAIService: OpenAiService,
    ) { }

    public async generateTranslation({ prompt, lang }: GenerateTranslationDto) {
        const response = await this.openAIService.clientOpenAI.responses.create({
            model: 'gpt-5.6-luna',
            instructions:  `Quiero que traduzcas el prompt que te mandare, detectes el idioma y lo traduzcas al que quiero`,
            input: prompt,
        });
        return response.output_text;
    }
}

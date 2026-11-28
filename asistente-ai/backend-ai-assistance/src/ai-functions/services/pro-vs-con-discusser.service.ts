import { Injectable } from '@nestjs/common';
import { ProVsConDiscusserDto } from '../dtos';
import { OpenAiService } from '../../common/services/open-ai/open-ai.service';

@Injectable()
export class ProVsConDiscusserService {

    constructor(
        private readonly openAIService: OpenAiService,
    ) { }

    public async generateProVsConDiscusser(proVsConDiscusserDto: ProVsConDiscusserDto): Promise<string> {
        const response = await this.openAIService.clientOpenAI.responses.create({
            model: 'gpt-5.6-luna', // gpt-5.6-luna si queres a dia de hoy octubre 2026 mejor precicion
            instructions:  `
                Se te dará una pregunta y tu tarea es dar una respuesta con pros y contras,
                la respuesta debe de ser en formato markdown,
                los pros y contras deben de estar en una lista,
            `,
            input: proVsConDiscusserDto.prompt,
        });
        const responseToString: string = response.output_text;
        return responseToString;
    }

    public async generateProVsConDiscusserStreamContent(proVsConDiscusserDto: ProVsConDiscusserDto) {
        return await this.openAIService.clientOpenAI.responses.create({
            stream: true,
            model: 'gpt-5-nano', // gpt-5.6-luna si queres a dia de hoy octubre 2026 mejor precicion
            instructions:  `
                Se te dará una pregunta y tu tarea es dar una respuesta con pros y contras,
                la respuesta debe de ser en formato markdown,
                los pros y contras deben de estar en una lista,
            `,
            input: proVsConDiscusserDto.prompt,
        });
    }
}

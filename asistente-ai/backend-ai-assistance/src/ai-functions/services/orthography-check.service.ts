
import { Injectable } from '@nestjs/common';
import { OpenAiService } from '../../common/services/open-ai/open-ai.service';
import { CheckOrthographyDto } from '../dtos';
import { OrthographyCheckResponse } from '../types';

@Injectable()
export class OrthographyCheckService {
  constructor(
    private readonly openAIService: OpenAiService,
  ) {}

  public async checkOrthography(
    checkOrthographyDto: CheckOrthographyDto,
  ): Promise<OrthographyCheckResponse> {
    const response = await this.openAIService.clientOpenAI.responses.create({
      model: 'gpt-5.6-luna', // gpt-5.6-luna si queres a dia de hoy octubre 2026 mejor precicion
    // max_output_tokens: checkOrthographyDto.max_tokens ?? 2000, no se por que esto se presta a que falle, a lo mejor por que consume mas de lo que mando
      instructions:
        `
            Eres Jarvis, un asistente amable y profesional.
        
            Te seran proveidos textos con posibles errores ortograficos y gramaticales,
            debes de responder en formato JSON,
            tu tarea es corregir y retornar informacion solucciones, tambien debes
            de dat un porcentaje de acierto por el usuario

            Si no hay errores debes de retornar un mensaje de felicitaciones

            Ejemplo de salida:
            {
                userScore: number,
                errors: string[], // ['error -> solucion'],
                message: string, // usa emojis y texto para felicitar al usuario
            }
        `,
      input: checkOrthographyDto.prompt,
    });
    const responseToJSON = JSON.parse(response.output_text ?? "{}");
    return responseToJSON as OrthographyCheckResponse;
  }
}

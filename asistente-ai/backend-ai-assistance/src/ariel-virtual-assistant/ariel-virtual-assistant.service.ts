import { Injectable } from '@nestjs/common';
import { OpenAiService } from '../common/services/open-ai/open-ai.service';
import { QuestionDto } from './dtos';

@Injectable()
export class ArielVirtualAssistantService {
  constructor(private readonly openAiService: OpenAiService) {}

  async createConversation() {
    const conversation =
      await this.openAiService.clientOpenAI.conversations.create();

    return { conversationId: conversation.id };
  }

  async userQuestion(questionDto: QuestionDto) {
    const client = this.openAiService.clientOpenAI;
    const conversationId =
      questionDto.conversationId ??
      (await client.conversations.create()).id;

    const vectorStoreId = process.env.OPENAI_VECTOR_STORE_ID;
    if (!vectorStoreId) {
      throw new Error('Falta configurar OPENAI_VECTOR_STORE_ID.');
    }

    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL ?? 'gpt-5.4-nano',
      conversation: conversationId,
      instructions: [
        'Eres Ariel, asistente virtual de atención al cliente.',
        'Responde en español, con amabilidad y de forma breve.',
        'Responde preguntas sobre las políticas basándote en el PDF conectado.',
        'Cuando puedas, menciona el título de la sección que respalda tu respuesta.',
        'Si no encuentras la respuesta en el PDF, dilo claramente.',
      ].join(' '),
      input: questionDto.question,
      tools: [
        {
          type: 'file_search',
          vector_store_ids: [vectorStoreId],
        },
      ],
    });

    return {
      conversationId,
      responseId: response.id,
      answer: response.output_text,
    };
  }
}
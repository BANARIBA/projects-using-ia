import { Injectable } from '@nestjs/common';
import { OpenAI } from 'openai';

@Injectable()
export class OpenAiService {
    private openAI: OpenAI = new OpenAI({
        apiKey: process.env.OPEN_AI_API_KEY,
    });
    
    public get clientOpenAI(): OpenAI {
        return this.openAI;
    }
}

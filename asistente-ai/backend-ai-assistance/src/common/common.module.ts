import { Module } from '@nestjs/common';
import { OpenAiService } from './services/open-ai/open-ai.service.js';
import { ClaudeAiService } from './services/claude-ai/claude-ai.service.js';

@Module({
  providers: [OpenAiService, ClaudeAiService],
  exports: [OpenAiService],
})
export class CommonModule {}

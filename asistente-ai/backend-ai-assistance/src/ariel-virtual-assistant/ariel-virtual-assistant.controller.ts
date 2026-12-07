import { Body, Controller, Post } from '@nestjs/common';
import { ArielVirtualAssistantService } from './ariel-virtual-assistant.service';
import { QuestionDto } from './dtos';

@Controller('ariel-virtual-assistant')
export class ArielVirtualAssistantController {
  constructor(
    private readonly assistantService: ArielVirtualAssistantService,
  ) {}

  @Post('create-conversation')
  createConversation() {
    return this.assistantService.createConversation();
  }

  @Post('user-question')
  userQuestion(@Body() questionDto: QuestionDto) {
    return this.assistantService.userQuestion(questionDto);
  }
}
import { Module } from '@nestjs/common';
import { ArielVirtualAssistantService } from './ariel-virtual-assistant.service';
import { ArielVirtualAssistantController } from './ariel-virtual-assistant.controller';
import { CommonModule } from '../common/common.module';

@Module({
  imports: [CommonModule],
  controllers: [ArielVirtualAssistantController],
  providers: [ArielVirtualAssistantService],
})
export class ArielVirtualAssistantModule {}

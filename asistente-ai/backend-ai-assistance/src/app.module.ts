import { Module } from '@nestjs/common';
import { CommonModule } from './common/common.module.js';
import { AiFunctionsModule } from './ai-functions/ai-functions.module.js';
import { ConfigModule } from '@nestjs/config';
import { ArielVirtualAssistantModule } from './ariel-virtual-assistant/ariel-virtual-assistant.module';
@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: ['.env']
    }),
    CommonModule,
    AiFunctionsModule,
    ArielVirtualAssistantModule,
  ],
  controllers: [],
  providers: [],
  exports: [],
})
export class AppModule {}

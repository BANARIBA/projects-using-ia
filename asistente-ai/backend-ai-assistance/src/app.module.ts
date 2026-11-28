import { Module } from '@nestjs/common';
import { CommonModule } from './common/common.module.js';
import { AiFunctionsModule } from './ai-functions/ai-functions.module.js';
import { ConfigModule } from '@nestjs/config';
@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: ['.env']
    }),
    CommonModule,
    AiFunctionsModule,
  ],
  controllers: [],
  providers: [],
  exports: [],
})
export class AppModule {}

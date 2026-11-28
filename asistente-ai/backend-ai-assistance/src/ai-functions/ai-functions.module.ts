import { Module } from '@nestjs/common';
import { OrthographyCheckService } from './services/orthography-check.service.js';
import { OrthographyCheckController } from './controllers/orthography-check.controller.js';
import { CommonModule } from '../common/common.module.js';
import { ProVsConDiscusserController } from './controllers/pro-vs-con-discusser.controller';
import { ProVsConDiscusserService } from './services/pro-vs-con-discusser.service';
import { TranslateController } from './controllers/translate.controller';
import { TranslateService } from './services/translate.service';
import { TextToAudioController } from './controllers/text-to-audio.controller';
import { TextToAudioService } from './services/text-to-audio.service';
import { AudioToTextController } from './controllers/audio-to-text.controller';
import { AudioToTextService } from './services/audio-to-text.service';

@Module({
    imports: [CommonModule],
    providers: [OrthographyCheckService, ProVsConDiscusserService, TranslateService, TextToAudioService, AudioToTextService],
    controllers: [
        OrthographyCheckController,
        ProVsConDiscusserController,
        TranslateController,
        TextToAudioController,
        AudioToTextController,
    ],
})
export class AiFunctionsModule {}

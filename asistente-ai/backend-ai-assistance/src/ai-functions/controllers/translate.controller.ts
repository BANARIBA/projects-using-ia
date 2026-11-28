import { Body, Controller, Post } from '@nestjs/common';
import { TranslateService } from '../services/translate.service';
import { GenerateTranslationDto } from '../dtos';

@Controller('translate')
export class TranslateController {

    constructor(
        private readonly translateService: TranslateService
    ) { }

    @Post("generate-translation")
    public generateTranslation(@Body() generateTranslationDto: GenerateTranslationDto) {
        return this.translateService.generateTranslation(generateTranslationDto);
    }
}

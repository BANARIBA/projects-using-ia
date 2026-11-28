import * as crypto from 'crypto';
import { Body, Controller, MaxFileSizeValidator, ParseFilePipe, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer'
import { AudioToTextService } from '../services/audio-to-text.service';
import { AudioFileValidator } from '../validators';
import { GenerateTextFromAudioDto } from '../dtos';

@Controller('audio-to-text')
export class AudioToTextController {

    constructor(
        private readonly audioToTextService: AudioToTextService,
    ) { }

    @Post('/generate-text')
    @UseInterceptors(
        FileInterceptor(
            'file',
            {
                storage: diskStorage({
                    destination: './generation/uploads',
                    filename: (req, file, callback) => {
                        const fileExt = file.originalname.split('.').pop();
                        const audioUUID = crypto.randomUUID();
                        const fileName: string = `${audioUUID}.${fileExt}`;
                        return callback(null, fileName);
                    }
                }),
            }
        )
    )
    public async generateText(
        @UploadedFile(
            new ParseFilePipe({
                validators: [
                    new MaxFileSizeValidator({ maxSize: 1000 * 1024 * 5, errorMessage: 'File is bigger than 5MB' }),
                    new AudioFileValidator({}),
                    /*new FileTypeValidator({
                    fileType: /^(audio\/mpeg|audio\/mp4|audio\/x-m4a|audio\/wav|audio\/ogg|audio\/webm)$/,
                    errorMessage: 'Only accepts audio files',
                    })*/
                ]
            }),
        ) file: Express.Multer.File,
        @Body() generateTextFromAudioDto: GenerateTextFromAudioDto,
    ) {
        return await this.audioToTextService.generateText(file, generateTextFromAudioDto)
    }
}

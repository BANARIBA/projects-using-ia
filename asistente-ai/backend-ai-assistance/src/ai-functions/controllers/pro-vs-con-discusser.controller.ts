import { Body, Controller, HttpStatus, Post, Res } from '@nestjs/common';
import { ProVsConDiscusserDto } from '../dtos';
import { ProVsConDiscusserService } from '../services/pro-vs-con-discusser.service';
import type { Response } from 'express';

@Controller('pro-vs-con-discusser')
export class ProVsConDiscusserController {

    constructor(
        private readonly proVsConDiscusserService: ProVsConDiscusserService,
    ) { }

    @Post("")
    public generateProVsConDiscusser(@Body() proVsConDiscusserDto: ProVsConDiscusserDto) {
        return this.proVsConDiscusserService.generateProVsConDiscusser(proVsConDiscusserDto);
    }

    @Post("stream-content")
    public async generateProVsConDiscusserStreamContent(
        @Body() proVsConDiscusserDto: ProVsConDiscusserDto,
        @Res() res: Response,
    ) {
        const stream = await this.proVsConDiscusserService.generateProVsConDiscusserStreamContent(proVsConDiscusserDto);
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.setHeader('Transfer-Encoding', 'chunked');
        res.status(HttpStatus.OK);
        for await (const chunk of stream) {
            const content = (chunk as any).delta || (chunk as any).text || '';
            if (content) {
                // console.log(content);
                res.write(content); // Mandamos pedazo a pedazo o que se valla creando la respuesta
            }
        }
        res.end();
    }
}

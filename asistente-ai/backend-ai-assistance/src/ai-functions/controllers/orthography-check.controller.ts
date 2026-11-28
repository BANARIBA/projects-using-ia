
import { Body, Controller, Post } from '@nestjs/common';
import { OrthographyCheckService } from '../services/orthography-check.service';
import { CheckOrthographyDto } from '../dtos';
import { OrthographyCheckResponse } from '../types';

@Controller('orthography-check')
export class OrthographyCheckController {
  constructor(
    private readonly orthographyCheckService: OrthographyCheckService,
  ) {}

  @Post()
  async checkOrthography(
    @Body() checkOrthographyDto: CheckOrthographyDto,
  ): Promise<OrthographyCheckResponse> {
    return this.orthographyCheckService.checkOrthography(
      checkOrthographyDto,
    );
  }
}

import { Body, Controller, Post } from '@nestjs/common';
import { FallacyService } from './fallacy.service';

@Controller('fallacy')
export class FallacyController {
  constructor(private readonly fallacyService: FallacyService) {}

  @Post('analyze')
  async analyze(@Body() body: { sentence: string }) {
    return this.fallacyService.analyze(body.sentence);
  }
}
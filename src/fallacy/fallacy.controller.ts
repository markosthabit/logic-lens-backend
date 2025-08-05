import { Body, Controller, Post, UsePipes } from '@nestjs/common';
import { FallacyService } from './fallacy.service';
import { AnalyzeDto } from './dto/analyze.dto';
import { ValidationPipe } from '@nestjs/common';

@Controller('fallacy')
export class FallacyController {
  constructor(private readonly fallacyService: FallacyService) {}

  @Post('analyze')
  @UsePipes(new ValidationPipe({ transform: true }))
  async analyze(@Body() analyzeDto: AnalyzeDto) {
    return this.fallacyService.analyze(analyzeDto.sentence);
  }
}

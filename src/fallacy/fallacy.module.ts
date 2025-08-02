import { Module } from '@nestjs/common';
import { FallacyController } from './fallacy.controller';
import { FallacyService } from './fallacy.service';
import { OpenAIModule } from '../openai/openai.module';
import { QdrantModule } from '../qdrant/qdrant.module';

@Module({
  imports: [OpenAIModule, QdrantModule],
  controllers: [FallacyController],
  providers: [FallacyService],
})
export class FallacyModule {}
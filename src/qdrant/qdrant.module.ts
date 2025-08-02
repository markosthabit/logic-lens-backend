import { Module } from '@nestjs/common';
import { QdrantService } from './qdrant.service';
import { OpenAIModule } from '../openai/openai.module';
import { ConfigurationModule } from 'src/config/configuration.module';
@Module({
  imports: [OpenAIModule, ConfigurationModule],
  providers: [QdrantService],
  exports: [QdrantService],
})
export class QdrantModule {}

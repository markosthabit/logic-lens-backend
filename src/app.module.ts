import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { OpenAIModule } from './openai/openai.module';
import { QdrantModule } from './qdrant/qdrant.module';
import { FallacyModule } from './fallacy/fallacy.module';
import { ConfigurationModule } from './config/configuration.module';

@Module({
  imports: [ConfigurationModule, OpenAIModule, QdrantModule, FallacyModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

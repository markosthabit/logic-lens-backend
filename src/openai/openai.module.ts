import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { OpenAIService } from './openai.service';
import { ConfigurationModule } from 'src/config/configuration.module';
@Module({
  imports: [
    HttpModule,
    ConfigurationModule
  ],
  providers: [OpenAIService],
  exports: [OpenAIService]
})
export class OpenAIModule {}
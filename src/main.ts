import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigurationService } from './config/configuration';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
 
  // Validate OpenAI key exists on startup
  const configService = app.get(ConfigurationService);
  try {
    configService.getOpenAIConfig();
    console.log('OpenAI configuration validated');
  } catch (error) {
    console.error('Configuration error:', error.message);
    process.exit(1);
  }
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigurationService } from './config/configuration';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Enable CORS with proper configuration
  app.enableCors({
    origin: [
      'http://localhost:5173', // Vite dev server
      'http://127.0.0.1:5173',
      // Add production domains here later
    ],
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
    allowedHeaders: 'Content-Type, Authorization',
  });
  
  // Add global validation pipe
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true,
  }));
  
  // Validate OpenAI key exists on startup
  const configService = app.get(ConfigurationService);
  try {
    configService.getOpenAIConfig();
    console.log('OpenAI configuration validated');
  } catch (error) {
    console.error('Configuration error:', error.message);
    process.exit(1);
  }

  await app.listen(3000);
  console.log(`Application is running on: ${await app.getUrl()}`);
}
bootstrap();
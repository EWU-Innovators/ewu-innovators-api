import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ResponseInterceptor } from './common/interceptors/response/response.interceptor.js';
import { StandardSchemaValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bodyParser: false,
  });
  // Prefix
  app.setGlobalPrefix('api/v1');

  // CORS
  app.enableCors({
    origin: [
      'https://ewuinnovators.com',
      'https://www.ewuinnovators.com',
      'https://dev.ewuinnovators.com',
      'http://localhost:3000',
    ],
    credentials: true,
  });

  // Interceptor
  app.useGlobalInterceptors(new ResponseInterceptor());

  // Pipe
  app.useGlobalPipes(new StandardSchemaValidationPipe());

  await app.listen(process.env.PORT ?? 5000);
}
await bootstrap();

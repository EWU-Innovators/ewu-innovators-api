import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ResponseInterceptor } from './common/interceptors/response/response.interceptor.js';
import { StandardSchemaValidationPipe } from '@nestjs/common';
import { NestExpressApplication } from '@nestjs/platform-express';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    bodyParser: false,
  });
  // Prefix
  app.setGlobalPrefix('v1');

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

  app.set('trust proxy', 2);

  await app.listen(process.env.PORT ?? 5000);
}
await bootstrap();

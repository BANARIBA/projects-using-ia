import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger, ValidationPipe } from '@nestjs/common';

export async function bootstrap() {
  const logger = new Logger("Teslo | Shop");
  const app = await NestFactory.create(AppModule);
  
  app.setGlobalPrefix('api');
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );
  await app.listen(process.env.BACKEND_TESLO_PORT ?? 3000);
  
  logger.log(`NodeJS Server started on port ${process.env.BACKEND_TESLO_PORT}`);
}
void bootstrap();

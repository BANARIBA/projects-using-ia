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
      forbidNonWhitelisted: true, // n lugar de solo ignorar las propiedades extra, rechaza la petición con un error 400 Bad Request avisando qué propiedad no está permitida.
      transform: true, // Convierte automáticamente los datos entrantes (que llegan como JSON plano o strings en el query)
    }),
  );
  await app.listen(process.env.BACKEND_TESLO_PORT ?? 3000);
  
  logger.log(`NodeJS Server started on port ${process.env.BACKEND_TESLO_PORT}`);
}
void bootstrap();

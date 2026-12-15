import {
  BadRequestException,
  ConflictException,
  HttpException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';

@Injectable()
export class ErrorHandlerService {
  private readonly logger = new Logger(ErrorHandlerService.name);

  public handle(error: any, context?: string): never {
    // 1. Si ya lanzaste una HttpException (ej. NotFoundException), la relanza tal cual
    if (error instanceof HttpException) {
      throw error;
    }

    // 2. Mapeo de errores de PostgreSQL / TypeORM
    switch (error?.code) {
      case '23505': // Unique violation (duplicado)
        throw new ConflictException(
          error.detail || 'Ya existe un registro con esos datos únicos',
        );

      case '23502': // Not-null violation (campo obligatorio vacío)
        throw new BadRequestException(
          `El campo '${error.column}' es obligatorio`,
        );

      case '23503': // Foreign key violation (relación inválida o en uso)
        throw new BadRequestException(
          'La referencia relacionada no existe o está en uso',
        );

      case '22P02': // Invalid text representation (UUID mal formado)
        throw new BadRequestException(
          'El formato del identificador enviado no es válido',
        );
    }

    // 3. Cualquier otro error no controlado se registra y se convierte en HttpException (500)
    this.logger.error(
      `Error inesperado${context ? ` en [${context}]` : ''}: ${error?.message}`,
      error?.stack,
    );

    throw new InternalServerErrorException(
      'Ocurrió un error inesperado, por favor revisa los logs del servidor',
    );
  }
}
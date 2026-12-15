import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductsModule } from './modules/products/products.module';
import { UsersModule } from './modules/users/users.module';
import { CommonModule } from './common/common.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: ['.env'],
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (cs: ConfigService) => ({
        type: 'postgres',
        host: cs.get<string>('BACKEND_TESLO_DB_HOST'),
        port: cs.get<number>('BACKEND_TESLO_DB_PORT'),
        database: cs.get<string>('BACKEND_TESLO_DB_NAME'),
        password: cs.get<string>('BACKEND_TESLO_DB_PASSWORD'),
        username: cs.get<string>('BACKEND_TESLO_DB_USERNAME'),
        autoLoadEntities: true,
        synchronize: true,
        extra: {
          options: '-c timezone=America/Tegucigalpa',
        },
      }),
    }),
    ProductsModule,
    UsersModule,
    CommonModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}

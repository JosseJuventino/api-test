import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ButtonsModule } from './buttons/buttons.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'mssql',
      host: 'LAPTOP-DH7CF1UF',
      port: 1433,
      username: 'sa',
      password: '123456',
      database: 'JARVISPOSVALLEDULCEPRUEBA',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: false, // ⚠️ Nunca usar true en producción
      options: {
        encrypt: false,
        trustServerCertificate: true,
      },
      logging: false,
    }),
    ButtonsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

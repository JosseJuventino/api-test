import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ButtonsModule } from './buttons/buttons.module';

@Module({
  imports: [ButtonsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ButtonsController } from './buttons.controller';
import { ButtonsService } from './buttons.service';
import { Button, ButtonSubChannel, ButtonProduct } from './entities';

@Module({
  imports: [TypeOrmModule.forFeature([Button, ButtonSubChannel, ButtonProduct])],
  controllers: [ButtonsController],
  providers: [ButtonsService],
  exports: [ButtonsService],
})
export class ButtonsModule {}

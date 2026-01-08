// src/buttons/buttons.module.ts
import { Module } from '@nestjs/common';
import { ButtonsController } from './buttons.controller';
import { ButtonsService } from './buttons.service';
import { DatabaseService } from '../database/database.service';

@Module({
  controllers: [ButtonsController],
  providers: [ButtonsService, DatabaseService],
})
export class ButtonsModule {}

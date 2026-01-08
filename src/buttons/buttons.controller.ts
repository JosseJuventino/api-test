// src/buttons/buttons.controller.ts
import { Controller, Get, Query } from '@nestjs/common';
import { ButtonsService } from './buttons.service';

@Controller('api/buttons')
export class ButtonsController {
  constructor(private readonly buttonsService: ButtonsService) {}

  @Get()
  async getAllButtons(@Query('details') includeDetails?: string) {
    try {
      const buttons =
        includeDetails === 'true'
          ? await this.buttonsService.findAllWithDetails()
          : await this.buttonsService.findAll();

      return {
        success: true,
        count: buttons.length,
        data: buttons,
      };
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      return {
        success: false,
        message: 'Error al obtener los botones',
        error: errorMessage,
      };
    }
  }
}

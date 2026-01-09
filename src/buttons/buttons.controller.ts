import {
  Controller,
  Get,
  Query,
  Param,
  ParseIntPipe,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { ButtonsService } from './buttons.service';
import {
  ButtonResponseDto,
  ButtonWithDetailsDto,
} from './dto/button-response.dto';

interface ApiResponse<T> {
  success: boolean;
  count?: number;
  data?: T;
  message?: string;
}

@Controller('api/buttons')
export class ButtonsController {
  constructor(private readonly buttonsService: ButtonsService) {}

  @Get()
  async getAllButtons(
    @Query('details') includeDetails?: string,
  ): Promise<ApiResponse<ButtonResponseDto[] | ButtonWithDetailsDto[]>> {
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
      throw new HttpException(
        {
          success: false,
          message: 'Error al obtener los botones',
          error: error instanceof Error ? error.message : 'Unknown error',
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get(':id')
  async getButtonById(
    @Param('id', ParseIntPipe) id: number,
    @Query('details') includeDetails?: string,
  ): Promise<ApiResponse<ButtonResponseDto | ButtonWithDetailsDto>> {
    try {
      const button =
        includeDetails === 'true'
          ? await this.buttonsService.findOneWithDetails(id)
          : await this.buttonsService.findOne(id);

      if (!button) {
        throw new HttpException(
          {
            success: false,
            message: `Botón con ID ${id} no encontrado`,
          },
          HttpStatus.NOT_FOUND,
        );
      }

      return {
        success: true,
        data: button,
      };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }

      throw new HttpException(
        {
          success: false,
          message: 'Error al obtener el botón',
          error: error instanceof Error ? error.message : 'Unknown error',
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}

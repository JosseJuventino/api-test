import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Button, ButtonSubChannel, ButtonProduct } from './entities';
import {
  ButtonResponseDto,
  ButtonWithDetailsDto,
  SubChannelDto,
  ProductDto,
} from './dto/button-response.dto';

@Injectable()
export class ButtonsService {
  private readonly logger = new Logger(ButtonsService.name);

  constructor(
    @InjectRepository(Button)
    private readonly buttonRepository: Repository<Button>,
    @InjectRepository(ButtonSubChannel)
    private readonly buttonSubChannelRepository: Repository<ButtonSubChannel>,
    @InjectRepository(ButtonProduct)
    private readonly buttonProductRepository: Repository<ButtonProduct>,
  ) {}

  async findAll(): Promise<ButtonResponseDto[]> {
    try {
      const buttons = await this.buttonRepository.find({
        order: {
          position: 'ASC',
          buttonName: 'ASC',
        },
      });

      return buttons;
    } catch (error) {
      this.logger.error('Error al obtener botones', error);
      throw new Error(
        `Error al obtener botones: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  async findAllWithDetails(): Promise<ButtonWithDetailsDto[]> {
    try {
      // Obtener todos los botones
      const buttons = await this.buttonRepository.find({
        order: {
          position: 'ASC',
          buttonName: 'ASC',
        },
      });

      // Obtener todos los subchannels y productos en paralelo
      const [allSubchannels, allProducts] = await Promise.all([
        this.buttonSubChannelRepository.find(),
        this.buttonProductRepository.find(),
      ]);

      // Mapear y combinar los datos
      const buttonsWithDetails: ButtonWithDetailsDto[] = buttons.map(
        (button) => {
          const subchannels: SubChannelDto[] = allSubchannels
            .filter((sc) => sc.buttonMask === button.buttonMask)
            .map((sc) => ({
              maskSubChannel: sc.maskSubChannel,
              price: sc.price,
              points: sc.points,
              isEnabled: sc.isEnabled,
            }));

          const products: ProductDto[] = allProducts
            .filter((p) => p.buttonMask === button.buttonMask)
            .map((p) => ({
              maskProduct: p.maskProduct,
              quantity: p.quantity,
              screen: p.screen,
            }));

          return {
            ...button,
            subchannels,
            products,
          };
        },
      );

      return buttonsWithDetails;
    } catch (error) {
      this.logger.error('Error al obtener botones con detalles', error);
      throw new Error(
        `Error al obtener botones con detalles: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  async findOne(id: number): Promise<ButtonResponseDto | null> {
    try {
      const button = await this.buttonRepository.findOne({
        where: { buttonID: id },
      });

      return button;
    } catch (error) {
      this.logger.error(`Error al obtener botón con ID ${id}`, error);
      throw new Error(
        `Error al obtener botón: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  async findOneWithDetails(id: number): Promise<ButtonWithDetailsDto | null> {
    try {
      const button = await this.buttonRepository.findOne({
        where: { buttonID: id },
      });

      if (!button) {
        return null;
      }

      const [subchannels, products] = await Promise.all([
        this.buttonSubChannelRepository.find({
          where: { buttonMask: button.buttonMask },
        }),
        this.buttonProductRepository.find({
          where: { buttonMask: button.buttonMask },
        }),
      ]);

      return {
        ...button,
        subchannels: subchannels.map((sc) => ({
          maskSubChannel: sc.maskSubChannel,
          price: sc.price,
          points: sc.points,
          isEnabled: sc.isEnabled,
        })),
        products: products.map((p) => ({
          maskProduct: p.maskProduct,
          quantity: p.quantity,
          screen: p.screen,
        })),
      };
    } catch (error) {
      this.logger.error(`Error al obtener botón con detalles, ID ${id}`, error);
      throw new Error(
        `Error al obtener botón con detalles: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }
}

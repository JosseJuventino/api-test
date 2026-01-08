// src/buttons/buttons.service.ts
import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';

export interface Button {
  buttonID: number;
  buttonMask: string;
  buttonName: string;
  maskCategory: string;
  position: number;
  enabledDays: string;
  untilDate: Date;
  specificDate: Date;
  fromDate: Date;
  isEnabled: number;
  userCreate: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ButtonWithDetails extends Button {
  subchannels?: Array<{
    maskSubChannel: string;
    price: number;
    points: number;
    isEnabled: number;
  }>;
  products?: Array<{
    maskProduct: string;
    quantity: number;
    screen: number;
  }>;
}

@Injectable()
export class ButtonsService {
  constructor(private readonly databaseService: DatabaseService) {}

  async findAll(): Promise<Button[]> {
    try {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      const pool = this.databaseService.getPool();
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
      const result = await pool.request().query<Button>(`
        -- Created by GitHub Copilot in VSCode MSSQL - review carefully before executing
        SELECT 
          buttonID,
          buttonMask,
          buttonName,
          maskCategory,
          position,
          enabledDays,
          untilDate,
          specificDate,
          fromDate,
          isEnabled,
          userCreate,
          createdAt,
          updatedAt
        FROM dbo.buttons
        ORDER BY position, buttonName
      `);

      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      return result.recordset as Button[];
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      throw new Error(`Error al obtener botones: ${errorMessage}`);
    }
  }

  async findAllWithDetails(): Promise<ButtonWithDetails[]> {
    try {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      const pool = this.databaseService.getPool();
      
      const buttonsResult = await pool.request().query<Button>(`
        SELECT 
          buttonID,
          buttonMask,
          buttonName,
          maskCategory,
          position,
          enabledDays,
          untilDate,
          specificDate,
          fromDate,
          isEnabled,
          userCreate,
          createdAt,
          updatedAt
        FROM dbo.buttons
        ORDER BY position, buttonName
      `);

      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      const buttons = buttonsResult.recordset as Button[];

      // Paso 2: Obtener todos los subchannels
      interface SubchannelRow {
        buttonMask: string;
        maskSubChannel: string;
        price: number;
        points: number;
        isEnabled: number;
      }

      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
      const subchannelsResult = await pool.request().query<SubchannelRow>(`
        -- Created by GitHub Copilot in VSCode MSSQL - review carefully before executing
        SELECT 
          buttonMask,
          maskSubChannel,
          price,
          points,
          isEnabled
        FROM dbo.ButtonXSubChannel
      `);

      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      const subchannels = subchannelsResult.recordset as SubchannelRow[];

      // Paso 3: Obtener todos los productos
      interface ProductRow {
        buttonMask: string;
        maskProduct: string;
        quantity: number;
        screen: number;
      }

      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
      const productsResult = await pool.request().query<ProductRow>(`
        -- Created by GitHub Copilot in VSCode MSSQL - review carefully before executing
        SELECT 
          buttonMask,
          maskProduct,
          quantity,
          screen
        FROM dbo.buttonProducts
      `);

      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      const products = productsResult.recordset as ProductRow[];

      // Paso 4: Combinar todo
      const buttonsWithDetails: ButtonWithDetails[] = buttons.map((button) => {
        const buttonSubchannels = subchannels
          .filter((sc) => sc.buttonMask === button.buttonMask)
          .map((sc) => ({
            maskSubChannel: sc.maskSubChannel,
            price: sc.price,
            points: sc.points,
            isEnabled: sc.isEnabled,
          }));

        const buttonProducts = products
          .filter((p) => p.buttonMask === button.buttonMask)
          .map((p) => ({
            maskProduct: p.maskProduct,
            quantity: p.quantity,
            screen: p.screen,
          }));

        return {
          ...button,
          subchannels: buttonSubchannels,
          products: buttonProducts,
        };
      });

      return buttonsWithDetails;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      throw new Error(`Error al obtener botones con detalles: ${errorMessage}`);
    }
  }
}

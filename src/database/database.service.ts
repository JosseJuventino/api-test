// src/database/database.service.ts
import { Injectable } from '@nestjs/common';
import * as sql from 'mssql';

@Injectable()
export class DatabaseService {
  private pool: sql.ConnectionPool;

  constructor() {
    const config: sql.config = {
      user: 'sa',
      password: '123456',
      server: 'LAPTOP-DH7CF1UF',
      database: 'JARVISPOSVALLEDULCEPRUEBA',
      options: {
        encrypt: false,
        trustServerCertificate: true,
      },
    };

    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    this.pool = new sql.ConnectionPool(config);
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call
    void this.pool
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      .connect()
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      .catch((err: unknown) =>
        console.error('Database connection error:', err),
      );
  }

  getPool(): sql.ConnectionPool {
    return this.pool;
  }
}

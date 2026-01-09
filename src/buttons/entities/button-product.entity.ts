import { Entity, Column, PrimaryColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Button } from './button.entity';

@Entity('buttonProducts', { schema: 'dbo' })
export class ButtonProduct {
  @PrimaryColumn({ name: 'buttonMask', type: 'varchar', length: 255 })
  buttonMask: string;

  @PrimaryColumn({ name: 'maskProduct', type: 'varchar', length: 255 })
  maskProduct: string;

  @Column({ name: 'quantity', type: 'int' })
  quantity: number;

  @Column({ name: 'screen', type: 'int' })
  screen: number;

  @ManyToOne(() => Button, (button) => button.products)
  @JoinColumn({ name: 'buttonMask', referencedColumnName: 'buttonMask' })
  button: Button;
}

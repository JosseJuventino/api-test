import { Entity, Column, PrimaryColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Button } from './button.entity';

@Entity('ButtonXSubChannel', { schema: 'dbo' })
export class ButtonSubChannel {
  @PrimaryColumn({ name: 'buttonMask', type: 'varchar', length: 255 })
  buttonMask: string;

  @PrimaryColumn({ name: 'maskSubChannel', type: 'varchar', length: 255 })
  maskSubChannel: string;

  @Column({ name: 'price', type: 'decimal', precision: 18, scale: 2 })
  price: number;

  @Column({ name: 'points', type: 'int' })
  points: number;

  @Column({ name: 'isEnabled', type: 'int' })
  isEnabled: number;

  @ManyToOne(() => Button, (button) => button.subchannels)
  @JoinColumn({ name: 'buttonMask', referencedColumnName: 'buttonMask' })
  button: Button;
}

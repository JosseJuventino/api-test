import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { ButtonSubChannel } from './button-subchannel.entity';
import { ButtonProduct } from './button-product.entity';

@Entity('buttons', { schema: 'dbo' })
export class Button {
  @PrimaryGeneratedColumn({ name: 'buttonID' })
  buttonID: number;

  @Column({ name: 'buttonMask', type: 'varchar', length: 255 })
  buttonMask: string;

  @Column({ name: 'buttonName', type: 'varchar', length: 255 })
  buttonName: string;

  @Column({ name: 'maskCategory', type: 'varchar', length: 255 })
  maskCategory: string;

  @Column({ name: 'position', type: 'int' })
  position: number;

  @Column({ name: 'enabledDays', type: 'varchar', length: 255, nullable: true })
  enabledDays: string;

  @Column({ name: 'untilDate', type: 'datetime', nullable: true })
  untilDate: Date;

  @Column({ name: 'specificDate', type: 'datetime', nullable: true })
  specificDate: Date;

  @Column({ name: 'fromDate', type: 'datetime', nullable: true })
  fromDate: Date;

  @Column({ name: 'isEnabled', type: 'int' })
  isEnabled: number;

  @Column({ name: 'userCreate', type: 'int' })
  userCreate: number;

  @CreateDateColumn({ name: 'createdAt' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updatedAt' })
  updatedAt: Date;

  @OneToMany(() => ButtonSubChannel, (subchannel) => subchannel.button, {
    eager: false,
  })
  subchannels: ButtonSubChannel[];

  @OneToMany(() => ButtonProduct, (product) => product.button, { eager: false })
  products: ButtonProduct[];
}

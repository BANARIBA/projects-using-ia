import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Product } from './product.entity';

@Entity({ name: 'brands' })
export class Brand {
  @PrimaryGeneratedColumn('uuid')
  public id: string;

  @Column({ type: 'text', unique: true })
  public name: string;

  @Column({
    name: 'is_active',
    type: 'boolean',
    default: true,
  })
  public isActive: boolean;

  @Column({
    name: 'created_at',
    type: 'timestamptz',
  })
  public createdAt: Date;

  @Column({
    name: 'updated_at',
    type: 'timestamptz',
    nullable: true,
  })
  public updatedAt: Date | null;

  @Column({
    name: 'deleted_at',
    type: 'timestamptz',
    nullable: true,
  })
  public deletedAt?: Date | null;

  @OneToMany(() => Product, (product) => product.brand)
  public products: Product[];
}
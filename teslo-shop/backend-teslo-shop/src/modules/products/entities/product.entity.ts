import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Brand } from './brand.entity';
import { ProductImage } from './product-image.entity';

@Entity({ name: 'products' })
export class Product {
  @PrimaryGeneratedColumn('uuid')
  public id: string;

  @Column({ type: 'text', unique: true })
  public name: string;

  @Column({ type: 'text', nullable: true })
  public description: string;

  @Column({
    type: 'numeric',
    precision: 10,
    scale: 2,
    default: 0,
  })
  public price: number;

  @Column({ type: 'text', unique: true })
  public slug: string;

  @Column({ type: 'int', default: 0 })
  public stock: number;

  @Column({
    type: 'text',
    array: true,
    default: [],
  })
  public sizes: string[];

  @Column({ type: 'text' })
  public gender: string;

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

  @ManyToOne(() => Brand, (brand) => brand.products, {
    onDelete: 'RESTRICT',
    nullable: false,
  })
  @JoinColumn({ name: 'brand_id' })
  public brand: Brand;

  @Column({ type: 'text', default : [], nullable: false, array: true })
  public tags: string[];

  @OneToMany(() => ProductImage, (pi) => pi.product, { cascade: true })
  images?: ProductImage[];

  @BeforeInsert()
  @BeforeUpdate()
  checkSlugBeforeInsert() {
    if (!this.slug) {
      this.slug = this.name;
    }

    this.slug = this.slug.toLocaleLowerCase().replaceAll(' ', '_').replaceAll("'", "");
  }
}
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';
@Entity({ name: 'products', schema: 'policy' })
export class Product {
  @PrimaryGeneratedColumn('uuid') id!: string;
  // Simplified columns for skeleton:
  @Column({ nullable: true }) dummy_col?: string;
  @CreateDateColumn({ type: 'datetime2' }) created_at!: Date;
}

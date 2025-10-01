import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';
@Entity({ name: 'payments', schema: 'payment' })
export class Payment {
  @PrimaryGeneratedColumn('uuid') id!: string;
  // Simplified columns for skeleton:
  @Column({ nullable: true }) dummy_col?: string;
  @CreateDateColumn({ type: 'datetime2' }) created_at!: Date;
}

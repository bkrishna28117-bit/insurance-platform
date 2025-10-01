import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';
@Entity({ name: 'policys', schema: 'policy' })
export class Policy {
  @PrimaryGeneratedColumn('uuid') id!: string;
  // Simplified columns for skeleton:
  @Column({ nullable: true }) dummy_col?: string;
  @CreateDateColumn({ type: 'datetime2' }) created_at!: Date;
}

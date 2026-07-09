import { Entity, Column, PrimaryColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity({ name: 'organizations', schema: 'public' })
export class Organization {
  @PrimaryColumn({ type: 'varchar', length: 50 })
  id!: string;

  @Column({ type: 'varchar', length: 255 })
  name!: string;

  @Column({ name: 'schema_name', type: 'varchar', length: 100, unique: true })
  schemaName!: string;

  @Column({ type: 'varchar', length: 20, default: 'pending_verification' })
  status!: 'pending_verification' | 'active' | 'suspended';

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}

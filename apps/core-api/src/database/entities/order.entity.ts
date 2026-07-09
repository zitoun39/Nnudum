import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, Index } from 'typeorm';
import { ModuleKey } from './module-entitlement.entity';

@Entity({ name: 'orders', schema: 'public' })
@Index(['provider', 'providerRef'], { unique: true })
export class Order {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'organization_id', type: 'varchar', length: 50 })
  organizationId!: string;

  @Column({ name: 'module_key', type: 'varchar', length: 30 })
  moduleKey!: ModuleKey;

  @Column({ name: 'plan_tier', type: 'varchar', length: 20 })
  planTier!: string;

  @Column({ type: 'numeric', precision: 10, scale: 2 })
  amount!: string;

  @Column({ type: 'varchar', length: 3 })
  currency!: string;

  // satim | chargily | stripe (future) — see PaymentGateway interface
  @Column({ type: 'varchar', length: 20 })
  provider!: string;

  @Column({ name: 'provider_ref', type: 'varchar', length: 100, nullable: true })
  providerRef!: string | null;

  @Column({ type: 'varchar', length: 20, default: 'pending' })
  status!: 'pending' | 'paid' | 'failed';

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;
}

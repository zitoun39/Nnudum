import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, Index } from 'typeorm';

export type ModuleKey = 'mahattati' | 'jawdati' | 'archivi' | 'mawaridi';
export type EntitlementStatus = 'disabled' | 'trial' | 'active' | 'suspended' | 'expired';

// See Architecture Principle 21 (Marketplace) and Principle 23 (Mawaridi — quota-based entitlement).
@Entity({ name: 'module_entitlements', schema: 'public' })
@Index(['organizationId', 'moduleKey'], { unique: true })
export class ModuleEntitlement {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'organization_id', type: 'varchar', length: 50 })
  organizationId!: string;

  @Column({ name: 'module_key', type: 'varchar', length: 30 })
  moduleKey!: ModuleKey;

  @Column({ type: 'varchar', length: 20, default: 'disabled' })
  status!: EntitlementStatus;

  @Column({ name: 'plan_tier', type: 'varchar', length: 20, nullable: true })
  planTier!: string | null;

  // Mawaridi-specific (Principle 23): NULL for Mahattati/Jawdati/Archivi, numeric quota for Mawaridi.
  @Column({ name: 'listing_quota', type: 'integer', nullable: true })
  listingQuota!: number | null;

  @Column({ name: 'activated_at', type: 'timestamptz', nullable: true })
  activatedAt!: Date | null;

  @Column({ name: 'activated_by', type: 'varchar', length: 100, nullable: true })
  activatedBy!: string | null;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}

import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialCoreSchema1720000000000 implements MigrationInterface {
  name = 'InitialCoreSchema1720000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE public.organizations (
        id VARCHAR(50) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        schema_name VARCHAR(100) UNIQUE NOT NULL,
        status VARCHAR(20) NOT NULL DEFAULT 'pending_verification',
        created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
      );
    `);

    await queryRunner.query(`
      CREATE TABLE public.users (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        organization_id VARCHAR(50) NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
        is_platform_admin BOOLEAN NOT NULL DEFAULT false,
        email_verified BOOLEAN NOT NULL DEFAULT false,
        verification_token VARCHAR(255),
        verification_expires_at TIMESTAMPTZ,
        created_at TIMESTAMPTZ NOT NULL DEFAULT now()
      );
    `);

    await queryRunner.query(`
      CREATE TABLE public.module_entitlements (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        organization_id VARCHAR(50) NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
        module_key VARCHAR(30) NOT NULL CHECK (module_key IN ('mahattati', 'jawdati', 'archivi', 'mawaridi')),
        status VARCHAR(20) NOT NULL DEFAULT 'disabled'
          CHECK (status IN ('disabled', 'trial', 'active', 'suspended', 'expired')),
        plan_tier VARCHAR(20),
        listing_quota INTEGER,
        activated_at TIMESTAMPTZ,
        activated_by VARCHAR(100),
        created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        UNIQUE (organization_id, module_key)
      );
    `);
    await queryRunner.query(`
      CREATE INDEX idx_entitlements_active ON public.module_entitlements(organization_id, module_key)
      WHERE status IN ('active', 'trial');
    `);

    await queryRunner.query(`
      CREATE TABLE public.orders (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        organization_id VARCHAR(50) NOT NULL REFERENCES public.organizations(id),
        module_key VARCHAR(30) NOT NULL,
        plan_tier VARCHAR(20) NOT NULL,
        amount NUMERIC(10,2) NOT NULL,
        currency VARCHAR(3) NOT NULL,
        provider VARCHAR(20) NOT NULL,
        provider_ref VARCHAR(100),
        status VARCHAR(20) NOT NULL DEFAULT 'pending',
        created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        UNIQUE (provider, provider_ref)
      );
    `);

    // No seed data here on purpose — see AGENTS.md rule #5 (no real company names in mock data).
    // Add a separate seed script/migration with clearly generic demo_tenant_* rows if needed for local dev.
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS public.orders;`);
    await queryRunner.query(`DROP TABLE IF EXISTS public.module_entitlements;`);
    await queryRunner.query(`DROP TABLE IF EXISTS public.users;`);
    await queryRunner.query(`DROP TABLE IF EXISTS public.organizations;`);
  }
}

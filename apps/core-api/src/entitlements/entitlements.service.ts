import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ModuleEntitlement, ModuleKey, EntitlementStatus } from '../database/entities/module-entitlement.entity';

// NOTE (Build Order step 4+): once more than core-api needs to react to entitlement
// changes, replace this in-process log with a real Event Bus (Redis Streams / NATS) —
// see Architecture Principle "Entitlements" and AGENTS.md rule #1 on product independence.
// A NestJS EventEmitter alone would NOT reach other products' own processes.

@Injectable()
export class EntitlementsService {
  private readonly logger = new Logger(EntitlementsService.name);

  constructor(
    @InjectRepository(ModuleEntitlement)
    private readonly repo: Repository<ModuleEntitlement>,
  ) {}

  async getForOrganization(organizationId: string): Promise<Record<ModuleKey, EntitlementStatus>> {
    const rows = await this.repo.find({ where: { organizationId } });
    const result: Partial<Record<ModuleKey, EntitlementStatus>> = {};
    for (const row of rows) result[row.moduleKey] = row.status;
    return {
      mahattati: result.mahattati ?? 'disabled',
      jawdati: result.jawdati ?? 'disabled',
      archivi: result.archivi ?? 'disabled',
      mawaridi: result.mawaridi ?? 'disabled',
    };
  }

  async activate(
    organizationId: string,
    moduleKey: ModuleKey,
    planTier: string,
    activatedBy: string,
    listingQuota: number | null = null,
  ): Promise<ModuleEntitlement> {
    let row = await this.repo.findOne({ where: { organizationId, moduleKey } });
    if (!row) row = this.repo.create({ organizationId, moduleKey });

    row.status = 'active';
    row.planTier = planTier;
    row.activatedAt = new Date();
    row.activatedBy = activatedBy;
    if (listingQuota !== null) row.listingQuota = listingQuota;

    const saved = await this.repo.save(row);
    this.publishEvent('ModuleActivated', saved);
    return saved;
  }

  async deactivate(organizationId: string, moduleKey: ModuleKey): Promise<void> {
    await this.repo.update({ organizationId, moduleKey }, { status: 'disabled' });
    this.publishEvent('ModuleDeactivated', { organizationId, moduleKey });
  }

  // Mawaridi's free-tier default entitlement, created automatically right after registration
  // (Principle 23 — registration is universal/free; only publishing more than one listing is paid).
  async grantMawaridiFreeTier(organizationId: string): Promise<ModuleEntitlement> {
    return this.activate(organizationId, 'mawaridi', 'free', 'system-auto-registration', 1);
  }

  private publishEvent(eventName: string, payload: unknown) {
    // TODO (Build Order step 4+): publish to real Event Bus instead of logging.
    this.logger.log(`[event] ${eventName} ${JSON.stringify(payload)}`);
  }
}

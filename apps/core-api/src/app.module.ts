import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module';
import { AuthModule } from './auth/auth.module';
import { EntitlementsModule } from './entitlements/entitlements.module';
import { BillingModule } from './billing/billing.module';

// This app owns Core Platform concerns ONLY — never a business module
// (Mahattati/Jawdati/Archivi/Mawaridi). See AGENTS.md and Architecture Principle 3.

@Module({
  imports: [DatabaseModule, AuthModule, EntitlementsModule, BillingModule],
})
export class AppModule {}

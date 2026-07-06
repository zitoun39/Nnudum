import { Module } from '@nestjs/common';

// TODO (Build Order step 2): import AuthModule, EntitlementsModule, BillingModule here.
// This app owns Core Platform concerns ONLY — never a business module
// (Mahattati/Jawdati/Archivi/Mawaridi). See AGENTS.md and Architecture Principle 3.

@Module({
  imports: [],
})
export class AppModule {}

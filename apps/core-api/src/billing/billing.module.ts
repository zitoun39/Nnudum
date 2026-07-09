import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from '../database/entities/order.entity';
import { BillingService } from './billing.service';
import { WebhooksController } from './webhooks.controller';
import { SatimGateway } from './gateways/satim.gateway';
import { ChargilyGateway } from './gateways/chargily.gateway';
import { PaymentGatewayFactory } from './gateways/payment-gateway.factory';
import { EntitlementsModule } from '../entitlements/entitlements.module';

@Module({
  imports: [TypeOrmModule.forFeature([Order]), EntitlementsModule],
  providers: [BillingService, SatimGateway, ChargilyGateway, PaymentGatewayFactory],
  controllers: [WebhooksController],
  exports: [BillingService],
})
export class BillingModule {}

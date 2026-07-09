import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from '../database/entities/order.entity';
import { ModuleKey } from '../database/entities/module-entitlement.entity';
import { PaymentGatewayFactory, ProviderKey } from './gateways/payment-gateway.factory';

@Injectable()
export class BillingService {
  constructor(
    @InjectRepository(Order) private readonly orders: Repository<Order>,
    private readonly gateways: PaymentGatewayFactory,
  ) {}

  async createOrder(
    organizationId: string,
    moduleKey: ModuleKey,
    planTier: string,
    amount: string,
    currency: string,
    provider: ProviderKey,
  ) {
    const order = await this.orders.save(
      this.orders.create({ organizationId, moduleKey, planTier, amount, currency, provider, status: 'pending' }),
    );
    const gateway = this.gateways.resolve(provider);
    const checkout = await gateway.createCheckout({ id: order.id, amount: Number(amount), currency });
    order.providerRef = checkout.providerRef;
    await this.orders.save(order);
    return { orderId: order.id, redirectUrl: checkout.redirectUrl };
  }

  async findById(orderId: string) {
    return this.orders.findOne({ where: { id: orderId } });
  }

  async markPaid(orderId: string) {
    await this.orders.update({ id: orderId }, { status: 'paid' });
  }

  async markFailed(orderId: string) {
    await this.orders.update({ id: orderId }, { status: 'failed' });
  }
}

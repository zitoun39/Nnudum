import { Controller, Post, Param, Req, UnauthorizedException } from '@nestjs/common';
import { PaymentGatewayFactory, ProviderKey } from './gateways/payment-gateway.factory';
import { BillingService } from './billing.service';
import { EntitlementsService } from '../entitlements/entitlements.service';

@Controller('billing/webhooks')
export class WebhooksController {
  constructor(
    private readonly gateways: PaymentGatewayFactory,
    private readonly billing: BillingService,
    private readonly entitlements: EntitlementsService,
  ) {}

  // This is the moment the whole customer journey hinges on:
  // payment confirmed → entitlement activated, with zero human involvement.
  @Post(':provider')
  async handle(@Param('provider') provider: ProviderKey, @Req() req: any) {
    const gateway = this.gateways.resolve(provider);

    const signature = req.headers['x-signature'] as string;
    const rawBody: Buffer = req.rawBody ?? Buffer.from(JSON.stringify(req.body));
    if (!gateway.verifyWebhookSignature(rawBody, signature)) {
      throw new UnauthorizedException('توقيع Webhook غير صالح');
    }

    const event = gateway.parseWebhookEvent(req.body);
    const order = await this.billing.findById(event.orderId);
    if (!order || order.status === 'paid') return { received: true }; // idempotent

    if (event.status === 'paid') {
      await this.billing.markPaid(order.id);
      await this.entitlements.activate(order.organizationId, order.moduleKey, order.planTier, 'system-auto-billing');
    } else if (event.status === 'failed') {
      await this.billing.markFailed(order.id);
    }

    return { received: true };
  }
}

import { Injectable } from '@nestjs/common';
import { createHmac, timingSafeEqual } from 'crypto';
import { PaymentGateway, PaymentOrder, NormalizedPaymentEvent } from './payment-gateway.interface';

@Injectable()
export class SatimGateway implements PaymentGateway {
  // TODO: replace with real SATIM merchant credentials once available (.env.example has the keys).
  private readonly secret = process.env.SATIM_SECRET_KEY ?? '';

  async createCheckout(order: PaymentOrder) {
    // TODO: real call to SATIM's /rest/register endpoint once merchant credentials exist.
    return { redirectUrl: `https://satim.example/checkout/${order.id}`, providerRef: order.id };
  }

  verifyWebhookSignature(rawBody: Buffer, signature: string): boolean {
    if (!this.secret) return false;
    const computed = createHmac('sha256', this.secret).update(rawBody).digest('hex');
    try {
      return timingSafeEqual(Buffer.from(computed), Buffer.from(signature));
    } catch {
      return false;
    }
  }

  parseWebhookEvent(payload: any): NormalizedPaymentEvent {
    return {
      providerRef: payload.orderId,
      orderId: payload.orderNumber,
      status: payload.orderStatus === 2 ? 'paid' : payload.orderStatus === 3 ? 'failed' : 'pending',
      amount: (payload.amount ?? 0) / 100,
      currency: 'DZD',
    };
  }
}

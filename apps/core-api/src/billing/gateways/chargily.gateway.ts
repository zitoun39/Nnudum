import { Injectable } from '@nestjs/common';
import { createHmac, timingSafeEqual } from 'crypto';
import { PaymentGateway, PaymentOrder, NormalizedPaymentEvent } from './payment-gateway.interface';

@Injectable()
export class ChargilyGateway implements PaymentGateway {
  private readonly secret = process.env.CHARGILY_SECRET_KEY ?? '';

  async createCheckout(order: PaymentOrder) {
    // TODO: real call to Chargily Pay API once merchant credentials exist.
    return { redirectUrl: `https://chargily.example/checkout/${order.id}`, providerRef: order.id };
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
      providerRef: payload.id,
      orderId: payload.metadata?.orderId,
      status: payload.status === 'paid' ? 'paid' : payload.status === 'failed' ? 'failed' : 'pending',
      amount: payload.amount ?? 0,
      currency: payload.currency ?? 'DZD',
    };
  }
}

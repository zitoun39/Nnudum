// See architecture discussion: Payment Gateway Abstraction.
// Adding a new provider (e.g. Stripe) means implementing this interface only —
// zero changes to BillingService or the webhook controller.

export interface NormalizedPaymentEvent {
  providerRef: string;
  orderId: string;
  status: 'paid' | 'failed' | 'pending';
  amount: number;
  currency: string;
}

export interface PaymentOrder {
  id: string;
  amount: number;
  currency: string;
}

export interface PaymentGateway {
  createCheckout(order: PaymentOrder): Promise<{ redirectUrl: string; providerRef: string }>;
  verifyWebhookSignature(rawBody: Buffer, signatureHeader: string): boolean;
  parseWebhookEvent(payload: unknown): NormalizedPaymentEvent;
}

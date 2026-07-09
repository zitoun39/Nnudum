import { Injectable, NotImplementedException } from '@nestjs/common';
import { SatimGateway } from './satim.gateway';
import { ChargilyGateway } from './chargily.gateway';
import { PaymentGateway } from './payment-gateway.interface';

export type ProviderKey = 'satim' | 'chargily';

@Injectable()
export class PaymentGatewayFactory {
  constructor(
    private readonly satim: SatimGateway,
    private readonly chargily: ChargilyGateway,
  ) {}

  resolve(provider: ProviderKey): PaymentGateway {
    const map: Record<string, PaymentGateway> = { satim: this.satim, chargily: this.chargily };
    const gateway = map[provider];
    if (!gateway) throw new NotImplementedException(`بوابة الدفع ${provider} غير مفعّلة بعد`);
    return gateway;
  }
}

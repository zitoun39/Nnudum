import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { EntitlementsService } from './entitlements.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('me')
@UseGuards(JwtAuthGuard)
export class EntitlementsController {
  constructor(private readonly entitlements: EntitlementsService) {}

  // Consumed by the Shell's App Switcher (Architecture Principle 21) to show/hide product tiles.
  @Get('entitlements')
  async getMyEntitlements(@Req() req: any) {
    return this.entitlements.getForOrganization(req.user.organizationId);
  }
}

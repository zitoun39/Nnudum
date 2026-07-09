import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly jwt: JwtService) {}

  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest();
    const authHeader: string | undefined = req.headers['authorization'];
    if (!authHeader?.startsWith('Bearer ')) throw new UnauthorizedException('مفقود رمز الدخول');

    try {
      const token = authHeader.slice('Bearer '.length);
      const payload = this.jwt.verify(token);
      req.user = { id: payload.sub, organizationId: payload.organizationId, isPlatformAdmin: payload.isPlatformAdmin };
      return true;
    } catch {
      throw new UnauthorizedException('رمز الدخول غير صالح أو منتهي الصلاحية');
    }
  }
}

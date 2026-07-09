import { Injectable, BadRequestException, UnauthorizedException, ConflictException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { randomBytes } from 'crypto';
import { User } from '../database/entities/user.entity';
import { Organization } from '../database/entities/organization.entity';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { EntitlementsService } from '../entitlements/entitlements.service';

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 40);
}

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    @InjectRepository(User) private readonly users: Repository<User>,
    @InjectRepository(Organization) private readonly orgs: Repository<Organization>,
    private readonly jwt: JwtService,
    private readonly entitlements: EntitlementsService,
  ) {}

  // Step 1 of the customer journey (see AGENTS.md / architecture-principles.md):
  // registration is always free — no subscription required, per Principle 23.
  async register(dto: RegisterDto) {
    const existing = await this.users.findOne({ where: { email: dto.email } });
    if (existing) throw new ConflictException('البريد الإلكتروني مستخدم مسبقاً');

    const orgId = `${slugify(dto.organizationName)}_${randomBytes(3).toString('hex')}`;
    const org = await this.orgs.save(
      this.orgs.create({
        id: orgId,
        name: dto.organizationName,
        schemaName: `tenant_${orgId}`,
        status: 'pending_verification',
      }),
    );

    const passwordHash = await bcrypt.hash(dto.password, 12);
    const verificationToken = randomBytes(32).toString('hex');
    const verificationExpiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24h

    await this.users.save(
      this.users.create({
        email: dto.email,
        passwordHash,
        organizationId: org.id,
        emailVerified: false,
        verificationToken,
        verificationExpiresAt,
      }),
    );

    // TODO: send real email via a Notifications service. For now, log it (dev only).
    this.logger.log(`[dev-only] Verification link: /auth/verify?token=${verificationToken}`);

    return { message: 'تحقق من بريدك الإلكتروني لإكمال التسجيل', organizationId: org.id };
  }

  async verifyEmail(token: string) {
    const user = await this.users.findOne({ where: { verificationToken: token } });
    if (!user) throw new BadRequestException('رابط تحقق غير صالح');
    if (!user.verificationExpiresAt || user.verificationExpiresAt < new Date()) {
      throw new BadRequestException('انتهت صلاحية رابط التحقق');
    }

    user.emailVerified = true;
    user.verificationToken = null;
    user.verificationExpiresAt = null;
    await this.users.save(user);

    await this.orgs.update({ id: user.organizationId }, { status: 'active' });

    // TODO (Build Order step 4+): call schema-provisioner to create the tenant's
    // isolated PostgreSQL schema (ADR-0009) before this returns.

    // Mawaridi (Principle 23): free tier is granted automatically — no payment needed.
    await this.entitlements.grantMawaridiFreeTier(user.organizationId);

    return { message: 'تم التفعيل بنجاح' };
  }

  async login(dto: LoginDto) {
    const user = await this.users.findOne({ where: { email: dto.email } });
    if (!user || !(await bcrypt.compare(dto.password, user.passwordHash))) {
      throw new UnauthorizedException('بيانات الدخول غير صحيحة');
    }
    if (!user.emailVerified) {
      throw new UnauthorizedException('يرجى تفعيل بريدك الإلكتروني أولاً');
    }

    const payload = { sub: user.id, organizationId: user.organizationId, isPlatformAdmin: user.isPlatformAdmin };
    return {
      accessToken: this.jwt.sign(payload, { expiresIn: '2h' }),
      user: { id: user.id, email: user.email, organizationId: user.organizationId },
    };
  }

  // Short-lived SSO handoff token for entering a product subdomain (Principle 24).
  async issueSsoToken(userId: string, organizationId: string, productKey: string) {
    return this.jwt.sign({ sub: userId, organizationId, product: productKey }, { expiresIn: '60s' });
  }
}

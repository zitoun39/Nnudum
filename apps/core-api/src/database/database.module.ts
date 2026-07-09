import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Organization } from './entities/organization.entity';
import { User } from './entities/user.entity';
import { ModuleEntitlement } from './entities/module-entitlement.entity';
import { Order } from './entities/order.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.DATABASE_URL,
      entities: [Organization, User, ModuleEntitlement, Order],
      synchronize: false,
      autoLoadEntities: true,
    }),
    TypeOrmModule.forFeature([Organization, User, ModuleEntitlement, Order]),
  ],
  exports: [TypeOrmModule],
})
export class DatabaseModule {}

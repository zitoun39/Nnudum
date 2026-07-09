import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { Organization } from './entities/organization.entity';
import { User } from './entities/user.entity';
import { ModuleEntitlement } from './entities/module-entitlement.entity';
import { Order } from './entities/order.entity';

export const AppDataSource = new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL,
  entities: [Organization, User, ModuleEntitlement, Order],
  migrations: ['src/database/migrations/**/*.ts'],
  synchronize: false, // never true — always migrate explicitly, see AGENTS.md
  logging: process.env.NODE_ENV !== 'production',
});

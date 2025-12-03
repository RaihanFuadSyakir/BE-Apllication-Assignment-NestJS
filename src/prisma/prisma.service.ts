import {
  INestApplication,
  Injectable,
  OnModuleInit,
  OnModuleDestroy,
} from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import 'dotenv/config'; // Make sure environment variables are loaded
import { PrismaClient } from 'generated/prisma/client';
const connectionString = process.env.DATABASE_URL || '';
if (!connectionString) {
  throw new Error('DATABASE_URL environment variable is not set.');
}
const adapter = new PrismaPg({ connectionString });

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor() {
    super({
      adapter: adapter,
    });
  }
  async onModuleInit() {
    await this.$connect();
    console.log('Prisma client connected successfully.');
  }
  async onModuleDestroy() {
    await this.$disconnect();
    console.log('Prisma client disconnected.');
  }
}

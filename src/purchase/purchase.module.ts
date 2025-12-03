import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { PurchaseController } from './purchase.controller';
import { PurchaseService } from './purchase.service';
import { PrismaService } from '../prisma/prisma.service';
import { JwtStrategy } from '../auth/jwt.strategy';

@Module({
  imports: [AuthModule],
  controllers: [PurchaseController],
  providers: [PurchaseService, PrismaService, JwtStrategy],
  exports: [PurchaseService],
})
export class PurchaseModule {}

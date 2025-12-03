// src/auth/auth.module.ts

import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import dotenv from 'dotenv';

dotenv.config();
@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: '60m' }, // Token valid for 60 minutes
    }),
  ],
  providers: [AuthService, PrismaService], // PrismaService is needed here
  controllers: [AuthController],
  exports: [AuthService, JwtModule],
})
export class AuthModule {}

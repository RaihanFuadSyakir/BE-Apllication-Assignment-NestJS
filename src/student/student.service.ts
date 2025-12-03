import { Injectable, ConflictException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { StudentSignupDto } from './dto/student-signup.dto';
import { User } from 'generated/prisma/client';

const SALT_ROUNDS = 10;

@Injectable()
export class StudentService {
  constructor(private readonly prisma: PrismaService) {}

  async signup(data: StudentSignupDto) {
    // 1. Check for existing email
    const existingUser = await this.prisma.user.findUnique({
      where: { email: data.email },
    });

    if (existingUser) {
      throw new ConflictException('Email already in use.');
    }
    const hashedPassword = await bcrypt.hash(data.password, SALT_ROUNDS);
    const student = await this.prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        password: hashedPassword,
        grade: data.grade,
      },
      select: {
        id: true,
        name: true,
        email: true,
        grade: true,
      },
    });

    return student;
  }
}

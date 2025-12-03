import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePurchaseDto } from './dto/create-purchase.dto';
import { PurchaseRecord } from 'generated/prisma/client';
import { StudentPurchasesViewDto } from './dto/student-purchase.dto';
@Injectable()
export class PurchaseService {
  constructor(private readonly prisma: PrismaService) {}

  async createPurchase(
    data: CreatePurchaseDto,
    userId: number,
  ): Promise<PurchaseRecord> {
    const { bookId } = data;

    const book = await this.prisma.book.findUnique({ where: { id: bookId } });

    if (!book) {
      throw new NotFoundException(`Book with ID ${bookId} not found.`);
    }

    return this.prisma.purchaseRecord.upsert({
      where: {
        userId_bookId: {
          userId: userId,
          bookId: bookId,
        },
      },
      update: {
        purchaseDate: new Date(),
      },
      create: {
        userId: userId,
        bookId: bookId,
        purchaseDate: new Date(),
      },
      include: {
        book: true,
      },
    });
  }

  async getPurchasesByStudentId(
    studentId: number,
  ): Promise<StudentPurchasesViewDto> {
    const userWithPurchases = await this.prisma.user.findUnique({
      where: {
        id: studentId,
      },
      select: {
        id: true,
        name: true,
        email: true,
        bookPurchased: {
          orderBy: {
            purchaseDate: 'desc',
          },
          select: {
            purchaseDate: true,
            book: {
              select: {
                id: true,
                title: true,
                price: true,
              },
            },
          },
        },
      },
    });

    if (!userWithPurchases) {
      throw new NotFoundException(`Student with ID ${studentId} not found.`);
    }

    const { bookPurchased, ...userData } = userWithPurchases;

    return {
      ...userData,
      purchases: bookPurchased,
    } as StudentPurchasesViewDto;
  }
}

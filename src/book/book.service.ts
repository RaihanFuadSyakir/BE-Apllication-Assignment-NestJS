import { Injectable } from '@nestjs/common';
import { Book } from 'generated/prisma/browser';
import { PrismaService } from 'src/prisma/prisma.service';

type CreateDataBook = Omit<Book, 'id'>;

@Injectable()
export class BookService {
  constructor(private readonly prisma: PrismaService) {}
  async getAll() {
    return this.prisma.book.findMany();
  }
  async getById(id: number) {
    return this.prisma.book.findUnique({ where: { id } });
  }
  async create(data: CreateDataBook) {
    return this.prisma.book.create({ data });
  }
  async update(id: number, data: CreateDataBook) {
    return this.prisma.book.update({ where: { id }, data });
  }
  async delete(id: number) {
    return this.prisma.book.delete({ where: { id } });
  }
}

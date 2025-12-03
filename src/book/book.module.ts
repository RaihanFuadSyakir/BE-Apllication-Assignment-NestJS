import { Module } from '@nestjs/common';
import { BookService } from './book.service';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [BookService],
})
export class BookModule {}

import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { StudentModule } from './student/student.module';
import { BookModule } from './book/book.module';

@Module({
  imports: [StudentModule, BookModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

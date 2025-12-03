import { Controller, Post, Body } from '@nestjs/common';
import { StudentService } from './student.service';
import { StudentSignupDto } from './dto/student-signup.dto';

@Controller('students')
export class StudentController {
  constructor(private readonly studentService: StudentService) {}

  @Post('signup')
  async signup(@Body() data: StudentSignupDto) {
    return this.studentService.signup(data);
  }
}

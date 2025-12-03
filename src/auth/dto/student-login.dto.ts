import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class StudentLoginDto {
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsNotEmpty()
  @IsString()
  password: string;
}

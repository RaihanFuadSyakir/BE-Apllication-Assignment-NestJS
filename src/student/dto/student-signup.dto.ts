import {
  IsEmail,
  IsNotEmpty,
  IsInt,
  IsString,
  MinLength,
} from 'class-validator';
import { Type } from 'class-transformer';

export class StudentSignupDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsNotEmpty()
  @IsString()
  @MinLength(6) // Enforce a minimum password length
  password: string;

  @IsNotEmpty()
  @IsInt()
  @Type(() => Number)
  grade: number;
}

import {
  IsInt,
  IsString,
  IsEmail,
  IsDate,
  IsArray,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

class BookDetailDto {
  @IsInt()
  id: number;

  @IsString()
  title: string;

  @IsInt()
  price: number;
}

class PurchaseItemDto {
  @IsDate()
  @Type(() => Date)
  purchaseDate: Date;

  @ValidateNested()
  @Type(() => BookDetailDto)
  book: BookDetailDto;
}

export class StudentPurchasesViewDto {
  @IsInt()
  id: number;

  @IsString()
  name: string | null;

  @IsEmail()
  email: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PurchaseItemDto)
  purchases: PurchaseItemDto[];
}

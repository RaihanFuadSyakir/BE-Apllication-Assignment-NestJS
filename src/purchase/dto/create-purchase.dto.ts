import { IsInt, IsNotEmpty, IsPositive, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CreatePurchaseDto {
  // bookId
  @IsNotEmpty()
  @IsInt()
  @Type(() => Number)
  bookId: number;

  // quantity
  @IsNotEmpty()
  @IsInt()
  @IsPositive()
  @Min(1)
  @Type(() => Number)
  quantity: number;
}

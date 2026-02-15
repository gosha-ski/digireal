import { IsNumber, IsPositive } from 'class-validator';

export class DeductBalanceDto {
  @IsNumber()
  @IsPositive()
  amount: number;
}

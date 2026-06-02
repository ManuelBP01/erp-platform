import {
  IsNumber,
} from 'class-validator';

export class PayAccountReceivableDto {
  @IsNumber()
  amount: number;
}

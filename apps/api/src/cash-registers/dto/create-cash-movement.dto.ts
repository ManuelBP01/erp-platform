import {
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateCashMovementDto {
  @IsNumber()
  amount: number;

  @IsOptional()
  @IsString()
  description?: string;
}

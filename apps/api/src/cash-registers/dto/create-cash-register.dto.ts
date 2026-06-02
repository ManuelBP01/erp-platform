import {
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateCashRegisterDto {
  @IsString()
  companyId: string;

  @IsOptional()
  @IsString()
  warehouseId?: string;

  @IsString()
  openedById: string;

  @IsNumber()
  openingAmount: number;
}

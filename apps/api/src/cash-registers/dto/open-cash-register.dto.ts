import {
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export class OpenRegisterDto {
  @IsString()
  companyId: string;

  @IsOptional()
  @IsString()
  warehouseId?: string;

  @IsNumber()
  openingAmount: number;

  @IsString()
  openedById: string;
}

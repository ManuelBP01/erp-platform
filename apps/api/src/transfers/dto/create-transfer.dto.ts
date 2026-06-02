import {
  IsArray,
  IsString,
  ValidateNested,
  IsNumber,
} from 'class-validator';

import { Type } from 'class-transformer';

class TransferItemDto {
  @IsString()
  productId: string;

  @IsNumber()
  quantity: number;
}

export class CreateTransferDto {
  @IsString()
  fromWarehouseId: string;

  @IsString()
  toWarehouseId: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => TransferItemDto)
  items: TransferItemDto[];
}

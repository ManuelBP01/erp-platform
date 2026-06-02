import {
  IsEnum,
  IsString,
} from 'class-validator';

import { SaleDocumentType } from '@prisma/client';

export class CreateSaleDocumentDto {
  @IsString()
  companyId: string;

  @IsString()
  saleId: string;

  @IsString()
  seriesId: string;

  @IsEnum(SaleDocumentType)
  documentType: SaleDocumentType;
}

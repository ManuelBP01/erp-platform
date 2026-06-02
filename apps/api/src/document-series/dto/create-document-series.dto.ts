import {
  IsString,
  IsBoolean,
  IsOptional,
  IsNumber,
} from 'class-validator';

export class CreateDocumentSeriesDto {
  @IsString()
  companyId: string;

  @IsString()
  name: string;

  @IsString()
  documentType: string;

  @IsString()
  prefix: string;

  @IsOptional()
  @IsNumber()
  currentNumber?: number;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}

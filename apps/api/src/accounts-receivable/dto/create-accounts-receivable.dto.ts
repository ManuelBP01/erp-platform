import {
IsString,
IsNumber,
IsOptional,
IsDateString,
} from 'class-validator';

export class CreateAccountsReceivableDto {
@IsString()
companyId: string;

@IsOptional()
@IsString()
customerId?: string;

@IsString()
saleId: string;

@IsNumber()
totalAmount: number;

@IsOptional()
@IsDateString()
dueDate?: Date;
}

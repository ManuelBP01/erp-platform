import {
  Controller,
  Post,
  Get,
  Patch,
  Body,
  Param,
  Req,
} from '@nestjs/common';

import { AccountsReceivableService } from './accounts-receivable.service';

import { CreateAccountsReceivableDto } from './dto/create-accounts-receivable.dto';

import { PayAccountReceivableDto } from './dto/pay-account-receivable.dto';

@Controller('accounts-receivable')
export class AccountsReceivableController {
  constructor(
    private readonly accountsReceivableService: AccountsReceivableService,
  ) {}

  @Post()
  create(
    @Body()
    dto: CreateAccountsReceivableDto,
  ) {
    return this.accountsReceivableService.create(
      dto,
    );
  }

  @Get()
  findAll(@Req() req: any) {
    return this.accountsReceivableService.findAll(
      req.user.companyId,
    );
  }

  @Patch(':id/pay')
  pay(
    @Param('id') id: string,
    @Body() dto: PayAccountReceivableDto,
  ) {
    return this.accountsReceivableService.registerPayment(
      id,
      dto.amount,
    );
  }
}

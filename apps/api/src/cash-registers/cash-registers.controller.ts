import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CloseRegisterDto } from './dto/close-cash-register.dto';
import { CashRegistersService } from './cash-registers.service';
import { CreateCashRegisterDto } from './dto/create-cash-register.dto';
import { CreateCashMovementDto } from './dto/create-cash-movement.dto';

@Controller('cash-registers')
@UseGuards(JwtAuthGuard)
export class CashRegistersController {
  constructor(
    private readonly cashRegistersService: CashRegistersService,
  ) {}

  @Get()
  getAll(@Req() req: any) {
    return this.cashRegistersService.findAll(
      req.user.companyId,
    );
  }

  @Post('open')
open(
  @Body() data: CreateCashRegisterDto,) {
    return this.cashRegistersService.open(data);
}

@Patch(':id/close')
close(
  @Param('id') id: string,
  @Body() dto: CloseRegisterDto,
) {
  return this.cashRegistersService.close(
    id,
    dto.closingAmount,
    'cmpqiuv570001vb1o7xys2ozz',
  );
}

@Post(':id/income')
income(
  @Param('id') id: string,
  @Body() dto: CreateCashMovementDto,
) {
  return this.cashRegistersService.addIncome(
    id,
    dto.amount,
    dto.description,
    'cmpqiuv570001vb1o7xys2ozz',
  );
}

@Post(':id/expense')
expense(
  @Param('id') id: string,
  @Body() dto: CreateCashMovementDto,
) {
  return this.cashRegistersService.addExpense(
    id,
    dto.amount,
    dto.description,
    'cmpqiuv570001vb1o7xys2ozz',
  );
}

@Get(':id/movements')
movements(
  @Param('id') id: string,
) {
  return this.cashRegistersService.getMovements(
    id,
  );
}

}

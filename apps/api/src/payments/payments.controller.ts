import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

import { CreatePaymentDto } from './dto/create-payment.dto';
import { PaymentsService } from './payments.service';

@Controller('payments')
@UseGuards(JwtAuthGuard)
export class PaymentsController {
  constructor(
    private readonly paymentsService: PaymentsService,
  ) {}

  @Post()
  create(
    @Body() data: CreatePaymentDto,
  ) {
    return this.paymentsService.create(data);
  }

  @Get()
  findAll(@Req() req: any) {
    return this.paymentsService.findAll(
      req.user.companyId,
    );
  }
}

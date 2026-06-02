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

import { CreatePurchaseDto } from './dto/create-purchase.dto';
import { PurchasesService } from './purchases.service';

@Controller('purchases')
@UseGuards(JwtAuthGuard)
export class PurchasesController {
  constructor(
    private readonly purchasesService: PurchasesService,
  ) {}

  @Get()
  findAll(@Req() req: any) {
    return this.purchasesService.findAll(
      req.user.companyId,
    );
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.purchasesService.findOne(id);
  }

  @Post()
  create(
    @Req() req: any,
    @Body() dto: CreatePurchaseDto,
  ) {
    return this.purchasesService.create(
      req.user.companyId,
      dto,
    );
  }

  @Patch(':id/receive')
  receive(
    @Param('id') id: string,
    @Req() req: any,
  ) {
    return this.purchasesService.receive(
      id,
      req.user.sub,
    );
  }
}

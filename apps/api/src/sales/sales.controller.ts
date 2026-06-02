import {
  Body,
  Controller,
  Get,
  Param,
  Post,
} from '@nestjs/common';

import { SalesService } from './sales.service';

import { CreateSaleDto } from './dto/create-sale.dto';

@Controller('sales')
export class SalesController {
  constructor(
    private readonly salesService: SalesService,
  ) {}

  @Get()
  findAll() {
    return this.salesService.findAll(
      'demo-company-id',
    );
  }

  @Get(':id')
  findOne(
    @Param('id') id: string,
  ) {
    return this.salesService.findOne(id);
  }

  @Post()
  create(
    @Body()
    dto: CreateSaleDto,
  ) {
    return this.salesService.create(
      'demo-company-id',
      'cmpqiuv570001vb1o7xys2ozz',
      dto,
    );
  }
}

import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';

import { TransfersService } from './transfers.service';
import { CreateTransferDto } from './dto/create-transfer.dto';

@Controller('transfers')
export class TransfersController {
  constructor(
    private readonly transfersService: TransfersService,
  ) {}

  @Get()
  findAll() {
    return this.transfersService.findAll(
      'demo-company-id',
    );
  }

  @Post()
  create(
    @Body()
    dto: CreateTransferDto,
  ) {
    return this.transfersService.create(
      'demo-company-id',
      dto,
    );
  }

  @Patch(':id/receive')
  receive(
    @Param('id') id: string,
  ) {
    return this.transfersService.receive(
      id,
      'cmpqiuv570001vb1o7xys2ozz',
    );
  }
}

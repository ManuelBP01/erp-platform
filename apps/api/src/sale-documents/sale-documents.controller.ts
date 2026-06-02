import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

import { CreateSaleDocumentDto } from './dto/create-sale-document.dto';
import { SaleDocumentsService } from './sale-documents.service';

@Controller('sale-documents')
@UseGuards(JwtAuthGuard)
export class SaleDocumentsController {
  constructor(
    private readonly saleDocumentsService: SaleDocumentsService,
  ) {}

  @Post()
  create(
    @Body() data: CreateSaleDocumentDto,
  ) {
    return this.saleDocumentsService.create(
      data,
    );
  }

  @Get()
  getAll(@Req() req: any) {
    return this.saleDocumentsService.findAll(
      req.user.companyId,
    );
  }
}

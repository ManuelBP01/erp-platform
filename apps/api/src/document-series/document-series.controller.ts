import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

import { DocumentSeriesService } from './document-series.service';
import { CreateDocumentSeriesDto } from './dto/create-document-series.dto';

@Controller('document-series')
@UseGuards(JwtAuthGuard)
export class DocumentSeriesController {
  constructor(
    private readonly documentSeriesService: DocumentSeriesService,
  ) {}

  @Get()
  getAll(@Req() req: any) {
    return this.documentSeriesService.findAll(
      req.user.companyId,
    );
  }

  @Post()
  create(
    @Body() data: CreateDocumentSeriesDto,
  ) {
    return this.documentSeriesService.create(
      data,
    );
  }
}

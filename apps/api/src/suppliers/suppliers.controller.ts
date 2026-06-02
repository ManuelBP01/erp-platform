import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

import { CreateSupplierDto } from './dto/create-supplier.dto';
import { UpdateSupplierDto } from './dto/update-supplier.dto';
import { SuppliersService } from './suppliers.service';

@Controller('suppliers')
@UseGuards(JwtAuthGuard)
export class SuppliersController {
  constructor(
    private readonly suppliersService: SuppliersService,
  ) {}

  @Get()
  getAll(@Req() req: any) {
    return this.suppliersService.findAll(
      req.user.companyId,
    );
  }

  @Get(':id')
  getOne(@Param('id') id: string) {
    return this.suppliersService.findOne(id);
  }

  @Post()
  create(
    @Body()
    data: CreateSupplierDto,
  ) {
    return this.suppliersService.create(data);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() data: UpdateSupplierDto,
  ) {
    return this.suppliersService.update(
      id,
      data,
    );
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.suppliersService.remove(id);
  }
}

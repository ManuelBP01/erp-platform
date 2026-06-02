import { Controller, Get } from '@nestjs/common';

import { KardexService } from './kardex.service';

@Controller('kardex')
export class KardexController {
  constructor(
    private readonly kardexService: KardexService,
  ) {}

  @Get()
  findAll() {
    return this.kardexService.findAll(
      'demo-company-id',
    );
  }
}

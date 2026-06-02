import { Module } from '@nestjs/common';

import { PrismaModule } from '../prisma/prisma.module';

import { KardexController } from './kardex.controller';
import { KardexService } from './kardex.service';

@Module({
  imports: [PrismaModule],
  controllers: [KardexController],
  providers: [KardexService],
})
export class KardexModule {}

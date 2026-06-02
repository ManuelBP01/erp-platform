import { Module } from '@nestjs/common';

import { AuthModule } from '../auth/auth.module';
import { PrismaModule } from '../prisma/prisma.module';

import { CashRegistersController } from './cash-registers.controller';
import { CashRegistersService } from './cash-registers.service';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
  ],
  controllers: [
    CashRegistersController,
  ],
  providers: [
    CashRegistersService,
  ],
})
export class CashRegistersModule {}

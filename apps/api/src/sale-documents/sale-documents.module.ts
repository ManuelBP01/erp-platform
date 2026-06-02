import { Module } from '@nestjs/common';

import { AuthModule } from '../auth/auth.module';
import { PrismaModule } from '../prisma/prisma.module';

import { SaleDocumentsController } from './sale-documents.controller';
import { SaleDocumentsService } from './sale-documents.service';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
  ],
  controllers: [
    SaleDocumentsController,
  ],
  providers: [
    SaleDocumentsService,
  ],
})
export class SaleDocumentsModule {}

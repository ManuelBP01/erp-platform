import { Module } from '@nestjs/common';

import { PrismaModule } from '../prisma/prisma.module';
import { AuthModule } from '../auth/auth.module';

import { DocumentSeriesController } from './document-series.controller';
import { DocumentSeriesService } from './document-series.service';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
  ],
  controllers: [
    DocumentSeriesController,
  ],
  providers: [
    DocumentSeriesService,
  ],
})
export class DocumentSeriesModule {}

import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

import { CreateSaleDocumentDto } from './dto/create-sale-document.dto';

@Injectable()
export class SaleDocumentsService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async create(
    data: CreateSaleDocumentDto,
  ) {
    const sale =
      await this.prisma.sale.findUnique({
        where: {
          id: data.saleId,
        },
      });

    if (!sale) {
      throw new NotFoundException(
        'Sale not found',
      );
    }

    const series =
      await this.prisma.documentSeries.findUnique({
        where: {
          id: data.seriesId,
        },
      });

    if (!series) {
      throw new NotFoundException(
        'Series not found',
      );
    }

    const nextNumber =
      series.currentNumber
        .toString()
        .padStart(8, '0');

    const documentNumber =
      `${series.prefix}-${nextNumber}`;

    const subtotal =
      sale.total / 1.18;

    const tax =
      sale.total - subtotal;

    const document =
      await this.prisma.saleDocument.create({
        data: {
          companyId: data.companyId,
          saleId: sale.id,
          seriesId: series.id,
          documentType: series.documentType,
          documentNumber,
          subtotal,
          tax,
          total: sale.total,
        },
      });

    await this.prisma.documentSeries.update({
      where: {
        id: series.id,
      },
      data: {
        currentNumber:
          series.currentNumber + 1,
      },
    });

    return document;
  }

  async findAll(companyId: string) {
    return this.prisma.saleDocument.findMany({
      where: {
        companyId,
      },
      include: {
        sale: true,
        series: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }
}

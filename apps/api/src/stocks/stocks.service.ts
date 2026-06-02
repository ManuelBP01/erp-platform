import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class StocksService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async findAll(companyId: string) {
    return this.prisma.stock.findMany({
      where: {
        warehouse: {
          companyId,
        },
      },
      include: {
        product: true,
        warehouse: true,
      },
      orderBy: {
        updatedAt: 'desc',
      },
    });
  }
}

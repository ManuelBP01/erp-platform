import { Injectable } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ReportsService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async dashboard(companyId: string) {
    const [
      totalProducts,
      totalCustomers,
      totalSuppliers,
      totalSales,
      totalPurchases,
      salesAmount,
      purchasesAmount,
    ] = await Promise.all([
      this.prisma.product.count({
        where: { companyId },
      }),

      this.prisma.customer.count({
        where: { companyId },
      }),

      this.prisma.supplier.count({
        where: { companyId },
      }),

      this.prisma.sale.count({
        where: { companyId },
      }),

      this.prisma.purchase.count({
        where: { companyId },
      }),

      this.prisma.sale.aggregate({
        where: { companyId },
        _sum: {
          total: true,
        },
      }),

      this.prisma.purchase.aggregate({
        where: { companyId },
        _sum: {
          total: true,
        },
      }),
    ]);

    return {
      totalProducts,
      totalCustomers,
      totalSuppliers,
      totalSales,
      totalPurchases,

      salesAmount:
        salesAmount._sum.total ?? 0,

      purchasesAmount:
        purchasesAmount._sum.total ?? 0,
    };
  }
}
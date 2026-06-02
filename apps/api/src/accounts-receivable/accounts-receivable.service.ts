import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import {
  AccountReceivableStatus,
} from '@prisma/client';

import { PrismaService } from '../prisma/prisma.service';

import { CreateAccountsReceivableDto } from './dto/create-accounts-receivable.dto';

@Injectable()
export class AccountsReceivableService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async create(
    data: CreateAccountsReceivableDto,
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

    return this.prisma.accountReceivable.create({
      data: {
        companyId: data.companyId,
        customerId: data.customerId,
        saleId: data.saleId,

        totalAmount: data.totalAmount,

        paidAmount: 0,

        balance: data.totalAmount,

        dueDate: data.dueDate,

        status:
          AccountReceivableStatus.PENDING,
      },
    });
  }

  async findAll(companyId: string) {
    return this.prisma.accountReceivable.findMany({
      where: {
        companyId,
      },
      include: {
        customer: true,
        sale: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async registerPayment(
    id: string,
    amount: number,
  ) {
    const account =
      await this.prisma.accountReceivable.findUnique({
        where: {
          id,
        },
      });

    if (!account) {
      throw new NotFoundException(
        'Account receivable not found',
      );
    }

    const paidAmount =
      account.paidAmount + amount;

    const balance =
      account.totalAmount - paidAmount;

    let status: AccountReceivableStatus =
      AccountReceivableStatus.PENDING;

    if (balance <= 0) {
      status =
        AccountReceivableStatus.PAID;
    } else if (paidAmount > 0) {
      status =
        AccountReceivableStatus.PARTIAL;
    }

    return this.prisma.accountReceivable.update({
      where: {
        id,
      },
      data: {
        paidAmount,
        balance,
        status,
      },
    });
  }
}

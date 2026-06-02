import { Injectable } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreateCashRegisterDto } from './dto/create-cash-register.dto';

@Injectable()
export class CashRegistersService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async findAll(companyId: string) {
    return this.prisma.cashRegister.findMany({
      where: {
        companyId,
      },
      include: {
        warehouse: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async open(data: CreateCashRegisterDto) {
  return this.prisma.cashRegister.create({
    data: {
      companyId: data.companyId,
      warehouseId: data.warehouseId,
      openedById: data.openedById,
      openingAmount: data.openingAmount,
    },
  });
}

async close(
  id: string,
  closingAmount: number,
  userId: string,
) {
  return this.prisma.cashRegister.update({
    where: {
      id,
    },
    data: {
      status: 'CLOSED',
      closingAmount,
      closedAt: new Date(),
      closedById: userId,
    },
  });
}

async addIncome(
  registerId: string,
  amount: number,
  description: string | undefined,
  userId: string,
) {
  return this.prisma.cashMovement.create({
    data: {
      registerId,
      type: 'INCOME',
      amount,
      description,
      createdById: userId,
    },
  });
}

async addExpense(
  registerId: string,
  amount: number,
  description: string | undefined,
  userId: string,
) {
  return this.prisma.cashMovement.create({
    data: {
      registerId,
      type: 'EXPENSE',
      amount,
      description,
      createdById: userId,
    },
  });
}

async getMovements(
  registerId: string,
) {
  return this.prisma.cashMovement.findMany({
    where: {
      registerId,
    },
    include: {
      createdBy: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });
}

}

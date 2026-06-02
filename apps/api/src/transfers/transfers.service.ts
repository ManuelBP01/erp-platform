import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

import { CreateTransferDto } from './dto/create-transfer.dto';

@Injectable()
export class TransfersService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async findAll(companyId: string) {
    return this.prisma.transfer.findMany({
      where: {
        companyId,
      },
      include: {
        fromWarehouse: true,
        toWarehouse: true,
        items: {
          include: {
            product: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async create(
    companyId: string,
    dto: CreateTransferDto,
  ) {
    const transferNumber =
      `TR-${Date.now()}`;

    return this.prisma.transfer.create({
      data: {
        transferNumber,
        companyId,
        fromWarehouseId:
          dto.fromWarehouseId,
        toWarehouseId:
          dto.toWarehouseId,

        items: {
          create: dto.items.map(
            (item) => ({
              productId:
                item.productId,
              quantity:
                item.quantity,
            }),
          ),
        },
      },

      include: {
        items: true,
      },
    });
  }

  async receive(
    transferId: string,
    userId: string,
  ) {
    const transfer =
      await this.prisma.transfer.findUnique({
        where: {
          id: transferId,
        },
        include: {
          items: true,
        },
      });

    if (!transfer) {
      throw new NotFoundException(
        'Transfer not found',
      );
    }

    if (
      transfer.status ===
      'COMPLETED'
    ) {
      throw new Error(
        'Transfer already completed',
      );
    }

    return this.prisma.$transaction(
      async (tx) => {
        const outMovement =
          await tx.inventoryMovement.create({
            data: {
              type: 'OUT',
              companyId:
                transfer.companyId,
              warehouseId:
                transfer.fromWarehouseId,
              createdById: userId,
              notes:
                `Transfer ${transfer.transferNumber}`,
            },
          });

        const inMovement =
          await tx.inventoryMovement.create({
            data: {
              type: 'IN',
              companyId:
                transfer.companyId,
              warehouseId:
                transfer.toWarehouseId,
              createdById: userId,
              notes:
                `Transfer ${transfer.transferNumber}`,
            },
          });

        for (const item of transfer.items) {
          const sourceStock =
            await tx.stock.findUnique({
              where: {
                productId_warehouseId: {
                  productId:
                    item.productId,
                  warehouseId:
                    transfer.fromWarehouseId,
                },
              },
            });

          if (
            !sourceStock ||
            sourceStock.quantity <
              item.quantity
          ) {
            throw new Error(
              'Insufficient stock',
            );
          }

          await tx.stock.update({
            where: {
              id: sourceStock.id,
            },
            data: {
              quantity:
                sourceStock.quantity -
                item.quantity,
            },
          });

          const targetStock =
            await tx.stock.findUnique({
              where: {
                productId_warehouseId: {
                  productId:
                    item.productId,
                  warehouseId:
                    transfer.toWarehouseId,
                },
              },
            });

          if (!targetStock) {
            await tx.stock.create({
              data: {
                productId:
                  item.productId,
                warehouseId:
                  transfer.toWarehouseId,
                quantity:
                  item.quantity,
              },
            });
          } else {
            await tx.stock.update({
              where: {
                id: targetStock.id,
              },
              data: {
                quantity:
                  targetStock.quantity +
                  item.quantity,
              },
            });
          }

          await tx.inventoryMovementItem.create({
            data: {
              movementId:
                outMovement.id,
              productId:
                item.productId,
              quantity:
                item.quantity,
            },
          });

          await tx.inventoryMovementItem.create({
            data: {
              movementId:
                inMovement.id,
              productId:
                item.productId,
              quantity:
                item.quantity,
            },
          });
        }

        await tx.transfer.update({
          where: {
            id: transferId,
          },
          data: {
            status:
              'COMPLETED',
          },
        });

        return {
          success: true,
        };
      },
    );
  }
}

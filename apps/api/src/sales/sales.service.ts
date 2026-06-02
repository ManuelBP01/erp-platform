import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

import { CreateSaleDto } from './dto/create-sale.dto';

@Injectable()
export class SalesService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async findAll(companyId: string) {
    return this.prisma.sale.findMany({
      where: { companyId },

      include: {
        customer: true,
        warehouse: true,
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

  async findOne(id: string) {
    const sale =
      await this.prisma.sale.findUnique({
        where: { id },

        include: {
          customer: true,
          warehouse: true,
          items: {
            include: {
              product: true,
            },
          },
        },
      });

    if (!sale) {
      throw new NotFoundException(
        'Sale not found',
      );
    }

    return sale;
  }

  async create(
    companyId: string,
    userId: string,
    dto: CreateSaleDto,
  ) {
    const total = dto.items.reduce(
      (sum, item) =>
        sum + item.quantity * item.price,
      0,
    );

    const saleNumber =
      `SO-${Date.now()}`;

    return this.prisma.$transaction(
      async (tx) => {

        for (const item of dto.items) {

          const stock =
            await tx.stock.findUnique({
              where: {
                productId_warehouseId: {
                  productId: item.productId,
                  warehouseId:
                    dto.warehouseId,
                },
              },
            });

          if (
            !stock ||
            stock.quantity <
              item.quantity
          ) {
            throw new BadRequestException(
              'Insufficient stock',
            );
          }
        }

        const sale =
          await tx.sale.create({
            data: {
              saleNumber,
              companyId,

              customerId:
                dto.customerId,

              warehouseId:
                dto.warehouseId,

              total,

              items: {
                create:
                  dto.items.map(
                    (item) => ({
                      productId:
                        item.productId,

                      quantity:
                        item.quantity,

                      price:
                        item.price,

                      subtotal:
                        item.quantity *
                        item.price,
                    }),
                  ),
              },
            },

            include: {
              items: true,
            },
          });

        const movement =
          await tx.inventoryMovement.create({
            data: {
              type: 'OUT',

              companyId,

              warehouseId:
                dto.warehouseId,

              createdById:
                userId,

              notes:
                `Sale ${sale.saleNumber}`,
            },
          });

        for (const item of dto.items) {

          const stock =
            await tx.stock.findUnique({
              where: {
                productId_warehouseId: {
                  productId:
                    item.productId,

                  warehouseId:
                    dto.warehouseId,
                },
              },
            });

          await tx.stock.update({
            where: {
              id: stock!.id,
            },

            data: {
              quantity:
                stock!.quantity -
                item.quantity,
            },
          });

          await tx.inventoryMovementItem.create({
            data: {
              movementId:
                movement.id,

              productId:
                item.productId,

              quantity:
                item.quantity,
            },
          });
        }

        return sale;
      },
    );
  }
}

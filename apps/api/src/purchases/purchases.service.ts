import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

import { CreatePurchaseDto } from './dto/create-purchase.dto';

@Injectable()
export class PurchasesService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async findAll(companyId: string) {
    return this.prisma.purchase.findMany({
      where: { companyId },
      include: {
        supplier: true,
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
    const purchase =
      await this.prisma.purchase.findUnique({
        where: { id },
        include: {
          supplier: true,
          warehouse: true,
          items: {
            include: {
              product: true,
            },
          },
        },
      });

    if (!purchase) {
      throw new NotFoundException(
        'Purchase not found',
      );
    }

    return purchase;
  }

  async create(
    companyId: string,
    dto: CreatePurchaseDto,
  ) {

    console.log({
  companyId,
  supplierId: dto.supplierId,
  warehouseId: dto.warehouseId,
});

    const total = dto.items.reduce(
      (sum, item) =>
        sum + item.quantity * item.cost,
      0,
    );

    const purchaseNumber =
      `PO-${Date.now()}`;

    return this.prisma.purchase.create({
      data: {
        purchaseNumber,
        companyId,
        supplierId: dto.supplierId,
        warehouseId: dto.warehouseId,
        total,

        items: {
          create: dto.items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            cost: item.cost,
            subtotal:
              item.quantity * item.cost,
          })),
        },
      },
      include: {
        items: true,
      },
    });
  }

  async receive(
  purchaseId: string,
  userId: string,
) {
  const purchase =
    await this.prisma.purchase.findUnique({
      where: {
        id: purchaseId,
      },
      include: {
        items: true,
      },
    });

  if (!purchase) {
    throw new NotFoundException(
      'Purchase not found',
    );
  }

  if (purchase.status === 'RECEIVED') {
    throw new Error(
      'Purchase already received',
    );
  }

  return this.prisma.$transaction(
    async (tx) => {
      const movement =
        await tx.inventoryMovement.create({
          data: {
            type: 'IN',
            companyId: purchase.companyId,
            warehouseId: purchase.warehouseId,
            createdById: userId,
            notes: `Purchase ${purchase.purchaseNumber}`,
          },
        });

      for (const item of purchase.items) {
        const stock =
          await tx.stock.findUnique({
            where: {
              productId_warehouseId: {
                productId: item.productId,
                warehouseId:
                  purchase.warehouseId,
              },
            },
          });

        if (!stock) {
          await tx.stock.create({
            data: {
              productId: item.productId,
              warehouseId:
                purchase.warehouseId,
              quantity: item.quantity,
            },
          });
        } else {
          await tx.stock.update({
            where: {
              id: stock.id,
            },
            data: {
              quantity:
                stock.quantity +
                item.quantity,
            },
          });
        }

        await tx.inventoryMovementItem.create({
          data: {
            movementId: movement.id,
            productId: item.productId,
            quantity: item.quantity,
          },
        });
      }

      await tx.purchase.update({
        where: {
          id: purchaseId,
        },
        data: {
          status: 'RECEIVED',
        },
      });

      return {
        success: true,
        movementId: movement.id,
      };
    },
);
}
}

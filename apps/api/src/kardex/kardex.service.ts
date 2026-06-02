import { Injectable } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class KardexService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async findAll(companyId: string) {
    const movements =
      await this.prisma.inventoryMovement.findMany({
        where: {
          companyId,
        },
        include: {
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

    return movements.flatMap((movement) =>
      movement.items.map((item) => ({
        movementId: movement.id,
        date: movement.createdAt,
        type: movement.type,
        warehouse: movement.warehouse.name,

        productId: item.productId,
        product: item.product.name,

        quantity: item.quantity,

        notes: movement.notes,
      })),
    );
  }
}

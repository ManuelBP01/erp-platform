import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class WarehousesService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.warehouse.findMany({
      include: {
        company: true,
        branch: true,
      },
    });
  }

  findOne(id: string) {
    return this.prisma.warehouse.findUnique({
      where: { id },
      include: {
        company: true,
        branch: true,
      },
    });
  }

  create(data: any) {
    return this.prisma.warehouse.create({
      data,
    });
  }

  update(id: string, data: any) {
    return this.prisma.warehouse.update({
      where: { id },
      data,
    });
  }

  remove(id: string) {
    return this.prisma.warehouse.delete({
      where: { id },
    });
  }
}

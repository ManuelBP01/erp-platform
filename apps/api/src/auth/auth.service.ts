import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async register(data: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    companyId: string;
  }) {
    const existingUser = await this.prisma.user.findUnique({
      where: {
        email: data.email,
      },
    });

    if (existingUser) {
      throw new BadRequestException('Email already exists');
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const ownerRole = await this.prisma.role.findFirst({
      where: {
        name: 'OWNER',
        companyId: data.companyId,
      },
    });

    if (!ownerRole) {
      throw new BadRequestException('OWNER role not found');
    }

    const user = await this.prisma.user.create({
      data: {
        email: data.email,
        password: hashedPassword,
        firstName: data.firstName,
        lastName: data.lastName,
        companyId: data.companyId,
      },
    });

    await this.prisma.userRole.create({
      data: {
        userId: user.id,
        roleId: ownerRole.id,
      },
    });

    return {
      message: 'User created successfully',
      userId: user.id,
    };
  }

  async login(email: string, password: string) {
    const user = await this.prisma.user.findUnique({
      where: {
        email,
      },
      include: {
        userRoles: {
          include: {
            role: true,
          },
        },
      },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const passwordValid = await bcrypt.compare(password, user.password);

    if (!passwordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const roleNames = user.userRoles.map((r) => r.role.name);

    const payload = {
      sub: user.id,
      email: user.email,
      companyId: user.companyId,
      roles: roleNames,
    };

    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}

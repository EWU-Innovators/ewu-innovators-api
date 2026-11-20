import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class RoleService {
  constructor(private readonly prisma: PrismaService) {}

  async findRoleByName(name: string) {
    const result = await this.prisma.role.findUnique({
      where: {
        name: name,
      },
    });

    if (!result) {
      throw new NotFoundException('Role not found');
    }
    return result;
  }
}

import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const result = await this.prisma.user.findMany({});

    if (result.length === 0) {
      throw new NotFoundException('No users registered yet');
    }
    return result;
  }

  async findById(id: string) {
    const result = await this.prisma.user.findUnique({
      where: {
        id,
      },
    });

    if (!result) {
      throw new NotFoundException('User is not found');
    }

    return result;
  }
}

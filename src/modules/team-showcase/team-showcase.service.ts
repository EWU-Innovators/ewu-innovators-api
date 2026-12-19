import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class TeamShowcaseService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    await this.prisma.teamShowcase.findMany({});
  }
}

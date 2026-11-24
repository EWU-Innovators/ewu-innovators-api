import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateProjectDto } from './project.validation.js';

@Injectable()
export class ProjectService {
  constructor(private readonly prisma: PrismaService) {}
  async findAll(myId: string) {
    return this.prisma.memberProject.findMany({
      where: {
        userId: myId,
      },
    });
  }

  async findFeatured(userId: string) {
    return this.prisma.memberProject.findMany({
      where: {
        userId,
        isFeatured: true,
      },
    });
  }

  async addProject(userId: string, payload: CreateProjectDto) {
    return this.prisma.memberProject.create({
      data: {
        ...payload,
        userId,
      },
    });
  }
}

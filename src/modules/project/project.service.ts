import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateProjectDto } from './project.validation.js';

@Injectable()
export class ProjectService {
  constructor(private readonly prisma: PrismaService) {}
  async findAll(myId: string) {
    return await this.prisma.memberProject.findMany({
      where: {
        userId: myId,
      },
    });
  }

  async findById(id: string) {
    const project = await this.prisma.memberProject.findUnique({
      where: {
        id,
      },
    });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    return project;
  }

  async findFeatured(userId: string) {
    return await this.prisma.memberProject.findMany({
      where: {
        userId,
        isFeatured: true,
      },
    });
  }

  async addProject(userId: string, payload: CreateProjectDto) {
    return await this.prisma.memberProject.create({
      data: {
        ...payload,
        userId,
      },
    });
  }

  async deleteProject(id: string) {
    await this.findById(id);

    return await this.prisma.memberProject.delete({
      where: {
        id,
      },
    });
  }
}

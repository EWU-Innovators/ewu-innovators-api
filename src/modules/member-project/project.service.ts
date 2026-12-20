import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateProjectDto, UpdateProjectDto } from './project.validation.js';

@Injectable()
export class ProjectService {
  constructor(private readonly prisma: PrismaService) {}
  async findAll(myId: string) {
    return await this.prisma.memberProject.findMany({
      where: {
        userId: myId,
      },
      include: {
        user: {
          select: {
            email: true,
            image: true,
            role: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
    });
  }

  async findById(projectId: string) {
    const project = await this.prisma.memberProject.findUnique({
      where: {
        id: projectId,
      },
      include: {
        user: {
          select: {
            email: true,
            image: true,
            role: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
    });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    return project;
  }

  async getProjectById(projectId: string, myId: string) {
    const project = await this.findById(projectId);

    if (!project.isFeatured && project.userId !== myId) {
      throw new ForbiddenException(
        "You can't see another user's unfeatured project",
      );
    }

    return project;
  }

  async findAllFeatured() {
    return await this.prisma.memberProject.findMany({
      where: {
        isFeatured: true,
      },
      include: {
        user: {
          select: {
            email: true,
            image: true,
            role: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
    });
  }

  async findFeaturedById(projectId: string) {
    const project = await this.prisma.memberProject.findUnique({
      where: {
        id: projectId,
        isFeatured: true,
      },
      include: {
        user: {
          select: {
            email: true,
            image: true,
            role: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
    });

    if (!project) {
      throw new NotFoundException('Featured project not found');
    }

    return project;
  }

  async addProject(myId: string, payload: CreateProjectDto) {
    return await this.prisma.memberProject.create({
      data: {
        ...payload,
        userId: myId,
      },
    });
  }

  async deleteProject(projectId: string, myId: string) {
    const project = await this.findById(projectId);

    if (project.userId !== myId) {
      throw new ForbiddenException("You can't delete another user's project");
    }

    return await this.prisma.memberProject.delete({
      where: {
        id: projectId,
        userId: myId,
      },
    });
  }

  async editProject(
    projectId: string,
    myId: string,
    payload: UpdateProjectDto,
  ) {
    const project = await this.findById(projectId);

    if (project.userId !== myId) {
      throw new ForbiddenException("You can't edit another user's project");
    }

    return await this.prisma.memberProject.update({
      where: {
        id: projectId,
        userId: myId,
      },
      data: {
        ...payload,
      },
    });
  }

  async toggleFeature(projectId: string, myId: string) {
    const project = await this.findById(projectId);

    if (project.userId !== myId) {
      throw new ForbiddenException(
        "You can't enable or disbale another user's project",
      );
    }

    return await this.prisma.memberProject.update({
      where: {
        id: projectId,
        userId: myId,
      },
      data: {
        isFeatured: !project.isFeatured,
      },
    });
  }
}

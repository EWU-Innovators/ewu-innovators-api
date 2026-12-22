import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { UserService } from '../user/user.service.js';
import {
  CreateTeamProjectDto,
  RejectTeamProjectDto,
  UpdateTeamProjectDto,
} from './team-project.validation.js';
import { ContentStatus } from '../../generated/prisma/enums.js';
import slug from 'slug';

@Injectable()
export class TeamProjectService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly userService: UserService,
  ) {}

  async create(createdById: string, payload: CreateTeamProjectDto) {
    const createdByRole = await this.userService.getUserRole(createdById);

    let projectStatus: ContentStatus = 'PENDING';
    const adminRole = ['ADMIN', 'SUPER_ADMIN'];
    if (adminRole.includes(createdByRole)) {
      projectStatus = 'PUBLISHED';
    }

    return await this.prisma.teamProject.create({
      data: {
        ...payload,
        status: projectStatus,
        slug: slug(payload.title),
        createdById,
      },
    });
  }

  async findAll() {
    return await this.prisma.teamProject.findMany({
      include: {
        createdBy: {
          select: {
            name: true,
            email: true,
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

  async findAllPublished() {
    return await this.prisma.teamProject.findMany({
      where: {
        status: 'PUBLISHED',
      },
      include: {
        createdBy: {
          select: {
            name: true,
            email: true,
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

  async findByStatus(createdById: string, status: ContentStatus) {
    const createdByRole = await this.userService.getUserRole(createdById);

    const adminRole = ['ADMIN', 'SUPER_ADMIN'];
    if (adminRole.includes(createdByRole)) {
      return await this.prisma.teamProject.findMany({
        where: {
          status,
        },
        include: {
          createdBy: {
            select: {
              name: true,
              email: true,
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

    return await this.prisma.teamProject.findMany({
      where: {
        status,
        createdById,
      },
      include: {
        createdBy: {
          select: {
            name: true,
            email: true,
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

  async findAllPending(createdById: string) {
    return await this.findByStatus(createdById, 'PENDING');
  }

  async findAllRejected(createdById: string) {
    return await this.findByStatus(createdById, 'REJECTED');
  }

  async findById(projectId: string) {
    const project = await this.prisma.teamProject.findUnique({
      where: {
        id: projectId,
      },
    });

    if (!project) {
      throw new NotFoundException('Team project not found');
    }

    return project;
  }

  async getPublishedTeamProjectById(projectId: string) {
    const project = await this.prisma.teamProject.findUnique({
      where: {
        id: projectId,
        status: 'PUBLISHED',
      },
    });

    if (!project) {
      throw new NotFoundException('Team project not found');
    }

    return project;
  }

  async approveTeamProject(projectId: string) {
    const project = await this.findById(projectId);

    if (project?.status === 'PUBLISHED') {
      throw new BadRequestException('The team project is already published');
    }

    return this.prisma.teamProject.update({
      where: {
        id: projectId,
        status: 'PENDING',
      },
      data: {
        status: 'PUBLISHED',
      },
    });
  }

  async rejectTeamProject(projectId: string, payload: RejectTeamProjectDto) {
    const project = await this.findById(projectId);

    if (project?.status === 'REJECTED') {
      throw new BadRequestException('The team project is already rejected');
    }

    return this.prisma.teamProject.update({
      where: {
        id: projectId,
        status: 'PENDING',
      },
      data: {
        status: 'REJECTED',
        reasonForRejection: payload!.reasonForRejection,
      },
    });
  }

  async edit(
    createdById: string,
    projectId: string,
    payload: UpdateTeamProjectDto,
  ) {
    const project = await this.findById(projectId);

    let baseSlug = project.slug;
    if (payload.title) {
      baseSlug = slug(payload.title);
    }

    if (createdById !== project.createdById) {
      throw new ForbiddenException(
        'You are not the author of this team project',
      );
    }

    const createdByRole = await this.userService.getUserRole(createdById);
    const adminRole = ['ADMIN', 'SUPER_ADMIN'];

    if (adminRole.includes(createdByRole)) {
      return await this.prisma.teamProject.update({
        where: {
          id: projectId,
          createdById,
        },
        data: {
          ...payload,
          slug: baseSlug,
        },
      });
    }

    return await this.prisma.teamProject.update({
      where: {
        id: projectId,
        createdById,
      },
      data: {
        ...payload,
        slug: baseSlug,
        status: 'PENDING',
        reasonForRejection: null,
      },
    });
  }

  async deleteTeamProject(createdById: string, projectId: string) {
    const project = await this.findById(projectId);
    const createdByRole = await this.userService.getUserRole(createdById);

    const adminRole = ['ADMIN', 'SUPER_ADMIN'];
    if (
      adminRole.includes(createdByRole) ||
      createdById === project.createdById
    ) {
      return await this.prisma.teamProject.delete({
        where: {
          id: projectId,
        },
      });
    }

    throw new ForbiddenException(
      "You are not the createdBy or you don't have the permission to delete this team project",
    );
  }
}

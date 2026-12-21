import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { UserService } from '../user/user.service.js';
import {
  AchievementQueryDto,
  CreateAchievementDto,
  RejectAchievementDto,
  UpdateAchievementDto,
} from './achievement.validation.js';
import { ContentStatus } from '../../generated/prisma/enums.js';
import slug from 'slug';

@Injectable()
export class AchievementService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly userService: UserService,
  ) {}

  async create(createdById: string, payload: CreateAchievementDto) {
    const createdByRole = await this.userService.getUserRole(createdById);

    let achievementStatus: ContentStatus = 'PENDING';
    const adminRole = ['ADMIN', 'SUPER_ADMIN'];
    if (adminRole.includes(createdByRole)) {
      achievementStatus = 'PUBLISHED';
    }

    return await this.prisma.achievement.create({
      data: {
        ...payload,
        status: achievementStatus,
        slug: slug(payload.title),
        createdById: createdById,
      },
    });
  }

  async findAll(type: AchievementQueryDto['type']) {
    return await this.prisma.achievement.findMany({
      where: {
        ...(type && { type }),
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

  async findAllPublished(type: AchievementQueryDto['type']) {
    return await this.prisma.achievement.findMany({
      where: {
        status: 'PUBLISHED',
        ...(type && { type }),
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

  async findByStatus(
    createdById: string,
    status: ContentStatus,
    type: AchievementQueryDto['type'],
  ) {
    const createdByRole = await this.userService.getUserRole(createdById);

    const adminRole = ['ADMIN', 'SUPER_ADMIN'];
    if (adminRole.includes(createdByRole)) {
      return await this.prisma.achievement.findMany({
        where: {
          status,
          ...(type && { type }),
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

    return await this.prisma.achievement.findMany({
      where: {
        status,
        createdById: createdById,
        ...(type && { type }),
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

  async findAllPending(createdById: string, type: AchievementQueryDto['type']) {
    return await this.findByStatus(createdById, 'PENDING', type);
  }

  async findAllRejeted(createdById: string, type: AchievementQueryDto['type']) {
    return await this.findByStatus(createdById, 'REJECTED', type);
  }

  async findById(achievementId: string) {
    const achievement = await this.prisma.achievement.findUnique({
      where: {
        id: achievementId,
      },
    });

    if (!achievement) {
      throw new NotFoundException('Achievement not found');
    }
    return achievement;
  }

  async getPublishedAchievementById(achievementId: string) {
    const achievement = await this.prisma.achievement.findUnique({
      where: {
        id: achievementId,
        status: 'PUBLISHED',
      },
    });

    if (!achievement) {
      throw new NotFoundException('Achievement not found');
    }

    return achievement;
  }

  async approveAchievement(achievementId: string) {
    const achievement = await this.findById(achievementId);

    if (achievement?.status === 'PUBLISHED') {
      throw new BadRequestException('The achievement is already published');
    }

    return this.prisma.achievement.update({
      where: {
        id: achievementId,
        status: 'PENDING',
      },
      data: {
        status: 'PUBLISHED',
      },
    });
  }

  async rejectAchievement(
    achievementId: string,
    payload: RejectAchievementDto,
  ) {
    const achievement = await this.findById(achievementId);

    if (achievement?.status === 'REJECTED') {
      throw new BadRequestException('The achievement is already rejected');
    }

    return this.prisma.achievement.update({
      where: {
        id: achievementId,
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
    achievementId: string,
    payload: UpdateAchievementDto,
  ) {
    const achievement = await this.findById(achievementId);

    let baseSlug = achievement.slug;
    if (payload.title) {
      baseSlug = slug(payload.title);
    }

    if (createdById !== achievement.createdById) {
      throw new ForbiddenException(
        `You are not the author of this ${achievement.type.toLocaleLowerCase()}`,
      );
    }

    return await this.prisma.achievement.update({
      where: {
        id: achievementId,
        createdById,
      },
      data: {
        ...payload,
        slug: baseSlug,
      },
    });
  }

  async deleteAchievement(createdById: string, achievementId: string) {
    const achievement = await this.findById(achievementId);

    const createdByRole = await this.userService.getUserRole(createdById);

    const adminRole = ['ADMIN', 'SUPER_ADMIN'];
    if (
      adminRole.includes(createdByRole) ||
      createdById === achievement.createdById
    ) {
      return await this.prisma.achievement.delete({
        where: {
          id: achievementId,
        },
      });
    }

    throw new ForbiddenException(
      `You are not the createdBy or you don't have the permission to delete this ${achievement.type.toLowerCase()}`,
    );
  }
}

import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { UserService } from '../user/user.service.js';
import {
  AchievementQueryDto,
  CreateAchievementDto,
  RejectAchievementDto,
} from './achievement.validation.js';
import {
  AchievementType,
  ContentStatus,
} from '../../generated/prisma/enums.js';
import slug from 'slug';

@Injectable()
export class AchievementService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly userService: UserService,
  ) {}

  async create(authorId: string, payload: CreateAchievementDto) {
    const authorRole = await this.userService.getUserRole(authorId);

    let achievementStatus: ContentStatus = 'PENDING';
    if (authorRole === 'SUPER_ADMIN' || authorRole === 'ADMIN') {
      achievementStatus = 'PUBLISHED';
    }

    return await this.prisma.achievement.create({
      data: {
        ...payload,
        status: achievementStatus,
        slug: slug(payload.title),
        createdById: authorId,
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
    authorId: string,
    status: ContentStatus,
    type: AchievementQueryDto['type'],
  ) {
    const authorRole = await this.userService.getUserRole(authorId);

    if (authorRole === 'ADMIN' || authorRole === 'SUPER_ADMIN') {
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
        createdById: authorId,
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

  async findAllPending(authorId: string, type: AchievementQueryDto['type']) {
    return await this.findByStatus(authorId, 'PENDING', type);
  }

  async findAllRejeted(authorId: string, type: AchievementQueryDto['type']) {
    return await this.findByStatus(authorId, 'REJECTED', type);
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
}

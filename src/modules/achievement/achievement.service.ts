import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { UserService } from '../user/user.service.js';
import { CreateAchievementDto } from './achievement.validation.js';
import { ContentStatus } from '../../generated/prisma/enums.js';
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

  async findAllPublished() {
    return await this.prisma.achievement.findMany({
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

  async findByStatus(authorId: string, status: ContentStatus) {
    const authorRole = await this.userService.getUserRole(authorId);

    if (authorRole === 'ADMIN' || authorRole === 'SUPER_ADMIN') {
      return await this.prisma.achievement.findMany({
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

    return await this.prisma.achievement.findMany({
      where: {
        status,
        createdById: authorId,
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

  async findAllPending(authorId: string) {
    return await this.findByStatus(authorId, 'PENDING');
  }

  async findAllRejeted(authorId: string) {
    return await this.findByStatus(authorId, 'REJECTED');
  }
}

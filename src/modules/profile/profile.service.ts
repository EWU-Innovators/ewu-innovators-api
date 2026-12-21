import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import {
  EditDesignationDto,
  type UpdateProfileDto,
} from './profile.validation.js';

@Injectable()
export class ProfileService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return await this.prisma.profile.findMany({
      include: {
        user: {
          select: {
            email: true,
            image: true,
          },
        },
      },
    });
  }

  async findById(userId: string) {
    const user = await this.prisma.profile.findUnique({
      where: {
        userId,
      },
    });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  async findMyProfile(userId: string) {
    const profile = await this.prisma.profile.findUnique({
      where: {
        userId,
      },
      include: {
        user: {
          select: {
            email: true,
            image: true,
            memberProjects: true,
            posts: true,
          },
        },
      },
    });
    if (!profile) {
      throw new NotFoundException('Profile not found');
    }
    return profile;
  }

  async findProfileByUsername(username: string) {
    const profile = await this.prisma.profile.findUnique({
      where: {
        username,
      },
      include: {
        user: {
          select: {
            email: true,
            image: true,
            memberProjects: {
              where: {
                isFeatured: true,
              },
            },
            posts: {
              include: {
                author: {
                  select: {
                    name: true,
                    image: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    return profile;
  }

  async editMyProfile(userId: string, payload: UpdateProfileDto) {
    let existingUser;
    if (payload.username) {
      existingUser = await this.prisma.profile.findFirst({
        where: {
          username: payload.username,
          userId: { not: userId },
        },
      });
    }

    if (existingUser) {
      throw new ConflictException(
        'This username is already taken by another user',
      );
    }

    return await this.prisma.profile.update({
      where: {
        userId,
      },
      data: {
        fullName: payload?.fullName,
        coverImage: payload?.coverImage,
        username: payload?.username,
        studentId: payload?.studentId,
        skills: payload?.skills,
        socialLinks: payload?.socialLinks ?? {},
        bio: payload?.bio,
        user: {
          update: {
            name: payload?.fullName,
            image: payload?.image,
          },
        },
      },
    });
  }
}

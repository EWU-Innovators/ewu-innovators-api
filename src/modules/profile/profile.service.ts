import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { type UpdateProfileDto } from './profile.validation.js';

@Injectable()
export class ProfileService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return await this.prisma.profile.findMany({});
  }

  async findMyProfile(userId: string) {
    const profile = await this.prisma.profile.findUnique({
      where: {
        userId,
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
      select: {
        id: true,
        fullName: true,
        bio: true,
        studentId: true,
        username: true,
        socialLinks: true,
        designation: true,
        isPublic: true,
        user: {
          select: {
            id: true,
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
        projects: true,
      },
    });

    if (!profile || !profile.isPublic) {
      throw new NotFoundException('Profile not found');
    }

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
        username: payload?.username,
        studentId: payload?.studentId,
        designation: payload?.designation,
        socialLinks: payload?.socialLinks ?? {},
        bio: payload?.bio,
        isPublic: payload?.isPublic,
      },
    });
  }
}

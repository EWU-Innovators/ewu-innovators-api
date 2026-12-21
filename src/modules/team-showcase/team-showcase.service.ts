import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import {
  TeamShowcaseDto,
  UpdateTeamShowcaseDto,
} from './team-showcase.validation.js';
import { EditDesignationDto } from '../profile/profile.validation.js';

@Injectable()
export class TeamShowcaseService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return await this.prisma.teamShowcase.findMany({
      orderBy: {
        displayOrder: 'asc',
      },
      include: {
        profile: {
          select: {
            fullName: true,
            username: true,
            designation: true,
            socialLinks: true,
          },
        },
      },
    });
  }

  async findById(id: string) {
    const member = await this.prisma.teamShowcase.findUnique({
      where: {
        id,
      },
      include: {
        profile: {
          select: {
            fullName: true,
            username: true,
            designation: true,
            socialLinks: true,
          },
        },
      },
    });

    if (!member) {
      throw new NotFoundException('Team member not found');
    }

    return member;
  }

  async create(payload: TeamShowcaseDto) {
    return await this.prisma.teamShowcase.create({
      data: {
        ...payload,
      },
    });
  }

  async edit(id: string, payload: UpdateTeamShowcaseDto) {
    await this.findById(id);

    const { designation, profileId, ...rest } = payload;

    return await this.prisma.teamShowcase.update({
      where: {
        id,
      },
      data: {
        ...rest,
        ...(designation && {
          profile: {
            update: {
              designation,
            },
          },
        }),
      },
    });
  }

  async delete(id: string) {
    await this.findById(id);

    return this.prisma.teamShowcase.delete({
      where: {
        id,
      },
    });
  }
}

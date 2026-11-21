import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import slug from 'slug';
import { type CreateTeamDto } from './team.validation.js';

@Injectable()
export class TeamService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return await this.prisma.team.findMany({
      include: {
        achievements: true,
        memberships: true,
      },
    });
  }

  async findBySlug(slug: string) {
    const team = await this.prisma.team.findUnique({
      where: {
        slug,
      },
      include: {
        achievements: true,
        memberships: true,
      },
    });
    if (!team) {
      throw new NotFoundException('Team not found');
    }
  }

  async create(payload: CreateTeamDto) {
    const baseSlug = slug(payload.name);

    return await this.prisma.team.create({
      data: {
        name: payload.name,
        slug: baseSlug,
        coverImage: payload.coverImage,
        description: payload.description,
      },
    });
  }
}

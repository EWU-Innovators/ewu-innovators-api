import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import slug from 'slug';
import {
  CreateMemberDto,
  UpdateTeamDto,
  type CreateTeamDto,
} from './team.validation.js';
import { TeamPosition } from '../../generated/prisma/enums.js';
import { UserService } from '../user/user.service.js';

@Injectable()
export class TeamService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly userService: UserService,
  ) {}

  async findAll() {
    return await this.prisma.team.findMany({
      include: {
        achievements: true,
        memberships: {
          select: {
            id: true,
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
            joinedAt: true,
            position: true,
          },
        },
      },
    });
  }

  async findMyTeams(currentUserId: string) {
    return await this.prisma.team.findMany({
      where: {
        memberships: {
          some: {
            userId: currentUserId,
          },
        },
      },
      select: {
        id: true,
        name: true,
        coverImage: true,
        description: true,
        slug: true,
        memberships: {
          select: {
            id: true,

            userId: true,
            user: {
              select: {
                name: true,
                email: true,
                image: true,
                profile: {
                  select: {
                    username: true,
                  },
                },
                role: {
                  select: {
                    id: true,
                    name: true,
                  },
                },
              },
            },
            position: true,
            joinedAt: true,
          },
        },
      },
    });
  }

  async findById(id: string) {
    const team = await this.prisma.team.findUnique({
      where: {
        id,
      },
      include: {
        achievements: true,
        memberships: {
          select: {
            id: true,
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
            joinedAt: true,
            position: true,
          },
        },
      },
    });
    if (!team) {
      throw new NotFoundException('Team not found');
    }
    return team;
  }

  async findAllTeamMembersByTeamId(teamId: string) {
    const teamAndMembers = await this.prisma.team.findUnique({
      where: {
        id: teamId,
      },
      select: {
        id: true,
        name: true,
        memberships: {
          select: {
            id: true,
            userId: true,
            user: {
              select: {
                name: true,
                email: true,
                image: true,
                profile: {
                  select: {
                    username: true,
                  },
                },
                role: {
                  select: {
                    id: true,
                    name: true,
                  },
                },
              },
            },
            position: true,
            joinedAt: true,
          },
        },
      },
    });
    if (!teamAndMembers) {
      throw new NotFoundException('Team not found');
    }

    return teamAndMembers;
  }

  async findSingleTeamMemberByTeamIdAndMemberId(
    teamId: string,
    userId: string,
  ) {
    const teamAndMember = await this.prisma.teamMembership.findUnique({
      where: {
        userId_teamId: {
          teamId,
          userId,
        },
      },
      include: {
        user: {
          select: {
            name: true,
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
    if (!teamAndMember) {
      throw new NotFoundException('Team or Member not found');
    }
    return teamAndMember;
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
    return team;
  }

  async create(payload: CreateTeamDto) {
    const baseSlug = slug(payload.name);

    const existing = await this.prisma.team.findUnique({
      where: { slug: baseSlug },
    });
    if (existing) {
      throw new ConflictException('A team with this name already exists');
    }

    return await this.prisma.team.create({
      data: {
        name: payload.name,
        slug: baseSlug,
        description: payload.description,
        coverImage: payload.coverImage,
      },
    });
  }

  async edit(teamId: string, payload: UpdateTeamDto) {
    const { slug: previousSlug } = await this.findById(teamId);

    let baseSlug = previousSlug;
    if (payload.name) {
      baseSlug = slug(payload.name);
    }

    if (baseSlug !== previousSlug) {
      const existingTeam = await this.prisma.team.findUnique({
        where: { slug: baseSlug },
      });
      if (existingTeam) {
        throw new ConflictException(
          'A team with this name or slug already exists',
        );
      }
    }

    return await this.prisma.team.update({
      where: {
        id: teamId,
      },
      data: {
        name: payload.name,
        slug: baseSlug,
        description: payload.description,
        coverImage: payload.coverImage,
      },
    });
  }

  async deleteTeam(teamId: string) {
    await this.findById(teamId);

    return this.prisma.team.delete({
      where: {
        id: teamId,
      },
    });
  }

  async addMember(teamId: string, payload: CreateMemberDto) {
    const existing = await this.prisma.teamMembership.findUnique({
      where: {
        userId_teamId: {
          teamId,
          userId: payload.userId,
        },
      },
    });

    if (existing) {
      throw new ConflictException('The user is already a member of this team');
    }

    return await this.prisma.teamMembership.create({
      data: {
        teamId,
        userId: payload.userId,
        position: payload.position,
      },
    });
  }

  async removeMember(teamId: string, userId: string, currentUserId: string) {
    const existing = await this.findSingleTeamMemberByTeamIdAndMemberId(
      teamId,
      userId,
    );

    const { role } = await this.userService.findById(currentUserId);
    const adminRole = ['ADMIN', 'SUPER_ADMIN'];

    if (existing.position === 'LEAD' && !adminRole.includes(role.name)) {
      if (userId === currentUserId) {
        throw new ForbiddenException("You can't remove yourself from the team");
      }
    }

    return await this.prisma.teamMembership.delete({
      where: {
        userId_teamId: {
          userId,
          teamId,
        },
      },
    });
  }

  async updateMemberPosition(
    teamId: string,
    userId: string,
    currentUserId: string,
    position: TeamPosition,
  ) {
    const existing = await this.findSingleTeamMemberByTeamIdAndMemberId(
      teamId,
      userId,
    );

    const { role } = await this.userService.findById(currentUserId);
    const adminRole = ['ADMIN', 'SUPER_ADMIN'];

    if (existing.position === 'LEAD' && !adminRole.includes(role.name)) {
      if (userId === currentUserId) {
        throw new ForbiddenException("You can't change your own position");
      }
    }
    if (position === existing.position) {
      throw new ConflictException(
        `Team Member ${existing.user.name} is already ${position}`,
      );
    }

    return this.prisma.teamMembership.update({
      where: {
        userId_teamId: { userId, teamId },
      },
      data: {
        position,
      },
    });
  }
}

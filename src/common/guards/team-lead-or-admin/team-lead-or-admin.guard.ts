import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { UserService } from '../../../modules/user/user.service.js';
import { PrismaService } from '../../../modules/prisma/prisma.service.js';

@Injectable()
export class TeamLeadOrAdminGuard implements CanActivate {
  constructor(
    private readonly userService: UserService,
    private readonly prisma: PrismaService,
  ) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();

    const userId = request?.user?.id;
    const teamId = request?.params?.teamId;

    const user = await this.userService.findById(userId);
    const userRole = user?.role?.name;

    const adminRole = ['ADMIN', 'SUPER_ADMIN'];
    if (adminRole.includes(userRole)) {
      return true;
    }

    if (teamId) {
      const specificTeamMember = await this.prisma.teamMembership.findUnique({
        where: {
          userId_teamId: {
            userId,
            teamId,
          },
        },
      });

      if (specificTeamMember?.position === 'LEAD') {
        return true;
      }

      throw new ForbiddenException('You are not the LEAD of this team');
    }

    const teamLead = await this.prisma.user.findUnique({
      where: {
        id: userId,
        teamMemberships: {
          some: {
            position: 'LEAD',
          },
        },
      },
    });

    if (teamLead) {
      return true;
    }

    throw new ForbiddenException(
      'You do not have sufficient permissions to perform this action',
    );
  }
}

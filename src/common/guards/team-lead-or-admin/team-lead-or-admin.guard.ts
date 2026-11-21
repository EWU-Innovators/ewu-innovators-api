import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { UserService } from '../../../modules/user/user.service.js';
import { PrismaService } from '../../../modules/prisma/prisma.service.js';
import { TeamService } from '../../../modules/team/team.service.js';

@Injectable()
export class TeamLeadOrAdminGuard implements CanActivate {
  constructor(
    private readonly userService: UserService,
    private readonly prisma: PrismaService,
    private readonly teamService: TeamService,
  ) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();

    const userId = request?.user?.id;

    const user = await this.userService.findById(userId);

    const userRole = user?.role?.name;
    // const teamMember = await this.prisma.team.findUnique({
    //   where: {

    //   },
    // });

    return true;
  }
}

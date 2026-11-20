import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PrismaService } from '../../../modules/prisma/prisma.service.js';
import { Roles } from '../../decorators/roles/roles.decorator.js';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly prisma: PrismaService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const roles = this.reflector.get(Roles, context.getHandler());

    if (!roles || roles.length === 0) {
      return true;
    }

    const request = context.switchToHttp().getRequest();

    const session = request.session;
    if (!session || !session.user) {
      throw new ForbiddenException('User is not authenticated');
    }

    const userRoleId = request?.user?.roleId;
    if (!userRoleId) {
      throw new ForbiddenException('User does not have an assigned role');
    }

    const userRole = await this.prisma.role.findUnique({
      where: { id: userRoleId },
    });
    if (!userRole || !roles.includes(userRole.name)) {
      throw new ForbiddenException(
        'You do not have sufficient permissions to perform this action',
      );
    }

    return true;
  }
}

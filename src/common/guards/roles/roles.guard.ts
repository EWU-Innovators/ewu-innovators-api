import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Roles } from '../../decorators/roles/roles.decorator.js';
import { UserService } from '../../../modules/user/user.service.js';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly userService: UserService,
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

    const userId = request?.user?.id;

    const user = await this.userService.findById(userId);

    const userRole = user?.role?.name;

    if (!userRole || !roles.includes(userRole)) {
      throw new ForbiddenException(
        'You do not have sufficient permissions to perform this action',
      );
    }

    return true;
  }
}

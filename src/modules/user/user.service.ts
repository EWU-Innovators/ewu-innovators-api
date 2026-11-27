import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { RoleService } from '../role/role.service.js';
import { type AccountStatus } from '../../generated/prisma/enums.js';

@Injectable()
export class UserService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly roleService: RoleService,
  ) {}

  async findAll() {
    const users = await this.prisma.user.findMany({
      include: {
        role: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
    return users;
  }

  async findById(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: {
        id: userId,
      },
      include: {
        role: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    if (!user) {
      throw new NotFoundException('User is not found');
    }

    return user;
  }

  async getMyUserData(userId: string) {
    return await this.findById(userId);
  }

  async getUserRole(userId: string) {
    const user = await this.findById(userId);

    return user?.role?.name;
  }

  async getUserStatus(userId: string) {
    const user = await this.findById(userId);

    return user?.status;
  }

  async updateUserRole(
    targetUserId: string,
    newRoleName: string,
    currentUserId: string,
  ) {
    const updateRole = await this.roleService.findRoleByName(newRoleName);
    const currentUserRole = await this.getUserRole(currentUserId);
    const targetUserRole = await this.getUserRole(targetUserId);

    if (targetUserId === currentUserId) {
      throw new ForbiddenException("You can't change your own role");
    }

    if (
      currentUserRole === 'ADMIN' &&
      (targetUserRole === 'ADMIN' || targetUserRole === 'SUPER_ADMIN')
    ) {
      throw new ForbiddenException(
        "You don't have permission to change Super Admin or another Admin's role",
      );
    }

    if (
      currentUserRole === 'ADMIN' &&
      (newRoleName === 'ADMIN' || newRoleName === 'SUPER_ADMIN')
    ) {
      throw new ForbiddenException(
        "You don't have permission to assign Super Admin or Admin role",
      );
    }

    if (newRoleName === targetUserRole) {
      throw new ConflictException(`The user is already ${targetUserRole}`);
    }

    return this.prisma.user.update({
      where: {
        id: targetUserId,
      },
      data: {
        roleId: updateRole.id,
      },
      include: {
        role: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
  }

  async activateOrSuspendUser(
    targetUserId: string,
    currentUserId: string,
    newStatus: AccountStatus,
  ) {
    const targetUserStatus = await this.getUserStatus(targetUserId);
    const targetUserRole = await this.getUserRole(targetUserId);
    const currentUserRole = await this.getUserRole(currentUserId);

    if (targetUserId === currentUserId) {
      throw new ForbiddenException("You can't activate or suspend yourself");
    }

    if (newStatus === targetUserStatus) {
      throw new ConflictException(`User is already ${targetUserStatus}`);
    }

    if (
      currentUserRole === 'ADMIN' &&
      (targetUserRole === 'SUPER_ADMIN' || targetUserRole === 'ADMIN')
    ) {
      throw new ForbiddenException(
        "You can't activate or suspend Super Admin or another Admin",
      );
    }

    return this.prisma.user.update({
      where: {
        id: targetUserId,
      },
      data: {
        status: newStatus,
      },
    });
  }

  async deleteUser(targetUserId: string, currentUserId: string) {
    const targetUserRole = await this.getUserRole(targetUserId);
    const currentUserRole = await this.getUserRole(currentUserId);

    if (targetUserId === currentUserId) {
      throw new ForbiddenException("You can't delete your own existence");
    }

    if (
      currentUserRole === 'ADMIN' &&
      (targetUserRole === 'SUPER_ADMIN' || targetUserRole === 'ADMIN')
    ) {
      throw new ForbiddenException(
        "You cant' delete Super Admin or Another Admin",
      );
    }

    return this.prisma.user.delete({
      where: {
        id: targetUserId,
      },
    });
  }
}

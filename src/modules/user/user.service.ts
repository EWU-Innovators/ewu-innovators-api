import {
  ConflictException,
  ForbiddenException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { RoleService } from '../role/role.service.js';
import { type AccountStatus } from '../../generated/prisma/enums.js';
import { AcceptInvitationDto, CreateInvitationDto } from './user.validation.js';
import { randomBytes } from 'node:crypto';
import { MailService } from '../mail/mail.service.js';
import { auth } from '../../lib/auth.js';

@Injectable()
export class UserService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly roleService: RoleService,
    private readonly mailService: MailService,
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

  async findAllPublic() {
    const users = await this.prisma.user.findMany({
      where: {
        status: 'ACTIVE',
        profile: {
          isPublic: true,
        },
      },
      select: {
        id: true,
        name: true,
        image: true,
        profile: {
          select: {
            id: true,
            username: true,
            designation: true,
            socialLinks: true,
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

  async findByEmail(email: string) {
    const user = await this.prisma.user.findUnique({
      where: {
        email,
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

  async findInvitationByEmail(email: string) {
    return await this.prisma.invitation.findUnique({
      where: {
        email,
      },
    });
  }

  async findAllInvitation() {
    return await this.prisma.invitation.findMany({});
  }

  async sendInvitation(payload: CreateInvitationDto) {
    const user = await this.findByEmail(payload.email);
    if (user) {
      throw new ConflictException(
        'The user is already a member of EWU Innovators',
      );
    }
    const invitation = await this.findInvitationByEmail(payload.email);

    if (invitation) {
      if (!invitation.isUsed)
        throw new ConflictException('Invitation already send to this email');

      throw new ConflictException('Already accepted your invitation');
    }

    const token = randomBytes(32).toString('hex');

    await this.prisma.invitation.create({
      data: {
        email: payload.email,
        token,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
      },
    });

    const url = `${process.env.FRONTEND_URL}/accept-invitation?token=${token}`;

    try {
      await this.mailService.sendInviteEmail(payload.email, url);
    } catch (error: any) {
      console.error('EMAIL SEND ERROR:', error);
      await this.prisma.invitation.delete({
        where: {
          email: payload.email,
        },
      });
      throw new InternalServerErrorException('Failed to send invitation email');
    }
    return { message: 'Invitation sent' };
  }

  async acceptInvitation(payload: AcceptInvitationDto) {
    const invitation = await this.findInvitationByEmail(payload.email);

    if (invitation?.email !== payload.email) {
      throw new ForbiddenException("We didn't send you member invitation");
    }
    if (invitation?.isUsed) {
      throw new ForbiddenException('Invitation already accepted');
    }
    if (invitation!.expiresAt < new Date()) {
      throw new ForbiddenException('Invitation time expired');
    }

    if (payload.token !== invitation?.token) {
      throw new ForbiddenException('Invalid token');
    }

    await auth.api.signUpEmail({
      body: {
        name: payload.name,
        email: payload.email,
        password: payload.password,
      },
    });

    await this.prisma.invitation.update({
      where: {
        email: payload.email,
      },
      data: {
        isUsed: true,
      },
    });
    return { message: 'Successfully signed up' };
  }
}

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

    const adminRole = ['ADMIN', 'SUPER_ADMIN'];
    if (currentUserRole === 'ADMIN' && adminRole.includes(targetUserRole)) {
      throw new ForbiddenException(
        "You don't have permission to change Super Admin or another Admin's role",
      );
    }

    if (currentUserRole === 'ADMIN' && adminRole.includes(newRoleName)) {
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

    const adminRole = ['ADMIN', 'SUPER_ADMIN'];
    if (currentUserRole === 'ADMIN' && adminRole.includes(targetUserRole)) {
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

    const adminRole = ['ADMIN', 'SUPER_ADMIN'];
    if (currentUserRole === 'ADMIN' && adminRole.includes(targetUserRole)) {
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
    return await this.prisma.invitation.findMany();
  }

  async sendInvitation(payload: CreateInvitationDto) {
    const user = await this.prisma.user.findUnique({
      where: {
        email: payload.email,
      },
    });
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
        designation: payload.designation,
        token,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
      },
    });

    const url = `${process.env.FRONTEND_URL}/signup?token=${token}&email=${payload.email}`;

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

  async deleteInvitation(email: string) {
    const invitation = await this.prisma.invitation.findUnique({
      where: {
        email,
      },
    });

    if (!invitation) {
      throw new NotFoundException('Invitation not found');
    }

    return await this.prisma.invitation.delete({
      where: {
        email,
      },
    });
  }
}

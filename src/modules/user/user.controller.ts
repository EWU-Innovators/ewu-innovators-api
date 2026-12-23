import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { UserService } from './user.service.js';
import {
  AuthGuard,
  Session,
  type UserSession,
} from '@thallesp/nestjs-better-auth';
import { RolesGuard } from '../../common/guards/roles/roles.guard.js';
import { Roles } from '../../common/decorators/roles/roles.decorator.js';
import {
  type AcceptInvitationDto,
  acceptInvitationSchema,
  type ChangeUserRoleDto,
  changeUserRoleShcema,
  type ChangeUserStatusDto,
  changeUserStatusSchema,
  createInvitaionSchema,
  type CreateInvitationDto,
} from './user.validation.js';
import { TeamLeadOrAdminGuard } from '../../common/guards/team-lead-or-admin/team-lead-or-admin.guard.js';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  @UseGuards(AuthGuard, TeamLeadOrAdminGuard)
  findAll() {
    return this.userService.findAll();
  }

  @Get('me')
  @UseGuards(AuthGuard)
  getMyUserData(@Session() session: UserSession) {
    const userId = session?.user?.id;
    return this.userService.getMyUserData(userId);
  }

  @Get('invitations')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(['SUPER_ADMIN'])
  findAllInvitation() {
    return this.userService.findAllInvitation();
  }

  @Get(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(['SUPER_ADMIN', 'ADMIN'])
  findById(@Param('id') id: string) {
    return this.userService.findById(id);
  }

  @Patch('change-role/:id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(['SUPER_ADMIN', 'ADMIN'])
  updateUserRole(
    @Param('id') targetUserId: string,
    @Session() session: UserSession,
    @Body({ schema: changeUserRoleShcema }) body: ChangeUserRoleDto,
  ) {
    const currentUserId = session?.user?.id;
    return this.userService.updateUserRole(
      targetUserId,
      body.role,
      currentUserId,
    );
  }

  @Patch('status/:id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(['SUPER_ADMIN', 'ADMIN'])
  activateOrSuspendUser(
    @Param('id') targetUserId: string,
    @Session() session: UserSession,
    @Body({ schema: changeUserStatusSchema }) body: ChangeUserStatusDto,
  ) {
    const currentUserId = session?.user?.id;
    return this.userService.activateOrSuspendUser(
      targetUserId,
      currentUserId,
      body.status,
    );
  }

  @Delete('invitations/:email')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(['SUPER_ADMIN'])
  deleteInvitation(@Param('email') email: string) {
    return this.userService.deleteInvitation(email);
  }

  @Delete(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(['SUPER_ADMIN', 'ADMIN'])
  deleteUser(
    @Param('id') targetUserId: string,
    @Session() session: UserSession,
  ) {
    const currentUserId = session?.user?.id;
    return this.userService.deleteUser(targetUserId, currentUserId);
  }

  @Post('send-invitation')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(['SUPER_ADMIN'])
  sendInvitation(
    @Body({ schema: createInvitaionSchema }) payload: CreateInvitationDto,
  ) {
    return this.userService.sendInvitation(payload);
  }

  @Post('accept-invitation')
  acceptInvitation(
    @Body({ schema: acceptInvitationSchema }) payload: AcceptInvitationDto,
  ) {
    return this.userService.acceptInvitation(payload);
  }
}

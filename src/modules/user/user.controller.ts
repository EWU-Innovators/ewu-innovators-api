import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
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
import { type ChangeUserDto, changeUserRoleShcema } from './user.validation.js';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(['SUPER_ADMIN', 'ADMIN'])
  findAll() {
    return this.userService.findAll();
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
  updateAnyUserRole(
    @Param('id') targetUserId: string,
    @Session() session: UserSession,
    @Body({ schema: changeUserRoleShcema }) body: ChangeUserDto,
  ) {
    const currentUserId = session?.user?.id;
    return this.userService.updateUserRole(
      targetUserId,
      body.role,
      currentUserId,
    );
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
}

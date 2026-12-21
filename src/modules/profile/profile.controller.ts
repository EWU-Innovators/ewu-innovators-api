import { Body, Controller, Get, Param, Patch, UseGuards } from '@nestjs/common';
import { ProfileService } from './profile.service.js';
import {
  AuthGuard,
  Session,
  type UserSession,
} from '@thallesp/nestjs-better-auth';
import { RolesGuard } from '../../common/guards/roles/roles.guard.js';
import { Roles } from '../../common/decorators/roles/roles.decorator.js';
import {
  type EditDesignationDto,
  editDesignationSchema,
  type UpdateProfileDto,
  updateProfileSchema,
} from './profile.validation.js';

@Controller('profiles')
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @Get()
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(['SUPER_ADMIN', 'ADMIN'])
  findAll() {
    return this.profileService.findAll();
  }

  @Get('me')
  @UseGuards(AuthGuard)
  findMyProfile(@Session() session: UserSession) {
    const userId = session?.user?.id;
    return this.profileService.findMyProfile(userId);
  }

  @Get(':username')
  findProfileByUserName(@Param('username') username: string) {
    return this.profileService.findProfileByUsername(username);
  }

  @Patch('me')
  @UseGuards(AuthGuard)
  editMyProfile(
    @Session() session: UserSession,
    @Body({ schema: updateProfileSchema }) payload: UpdateProfileDto,
  ) {
    const userId = session?.user?.id;
    return this.profileService.editMyProfile(userId, payload);
  }
}

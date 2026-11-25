import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { Roles } from '../../common/decorators/roles/roles.decorator.js';
import {
  AuthGuard,
  Session,
  type UserSession,
} from '@thallesp/nestjs-better-auth';
import { RolesGuard } from '../../common/guards/roles/roles.guard.js';
import { AchievementService } from './achievement.service.js';
import {
  type AchievementQueryDto,
  achievementQueryShcema,
  type CreateAchievementDto,
  createAchievementSchema,
  type RejectAchievementDto,
  rejectAchievementSchema,
  type UpdateAchievementDto,
  updateAchievementSchema,
} from './achievement.validation.js';

@Controller('achievements')
export class AchievementController {
  constructor(private readonly achievementService: AchievementService) {}

  @Post('/')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(['ADMIN', 'SUPER_ADMIN'])
  create(
    @Body({ schema: createAchievementSchema }) payload: CreateAchievementDto,
    @Session() session: UserSession,
  ) {
    const createdById = session?.user?.id;
    return this.achievementService.create(createdById, payload);
  }

  @Get('/')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(['ADMIN', 'SUPER_ADMIN'])
  findAll(
    @Query({ schema: achievementQueryShcema }) query: AchievementQueryDto,
  ) {
    return this.achievementService.findAll(query?.type);
  }

  @Get('published')
  findAllPublished(
    @Query({ schema: achievementQueryShcema }) query: AchievementQueryDto,
  ) {
    return this.achievementService.findAllPublished(query?.type);
  }

  @Get('pending')
  @UseGuards(AuthGuard)
  findAllPending(
    @Session() session: UserSession,
    @Query({ schema: achievementQueryShcema }) query: AchievementQueryDto,
  ) {
    const createdById = session?.user?.id;
    return this.achievementService.findAllPending(createdById, query?.type);
  }

  @Get('rejected')
  @UseGuards(AuthGuard)
  findAllRejected(
    @Session() session: UserSession,
    @Query({ schema: achievementQueryShcema }) query: AchievementQueryDto,
  ) {
    const createdById = session?.user?.id;
    return this.achievementService.findAllRejeted(createdById, query?.type);
  }

  @Get('published/:id')
  getPublishedAchievementById(@Param('id') achievementId: string) {
    return this.achievementService.getPublishedAchievementById(achievementId);
  }

  @Get(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(['ADMIN', 'SUPER_ADMIN'])
  findById(@Param('id') achievementId: string) {
    return this.achievementService.findById(achievementId);
  }

  @Patch(':id/approve')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(['ADMIN', 'SUPER_ADMIN'])
  approvePost(@Param('id') achievementId: string) {
    return this.achievementService.approveAchievement(achievementId);
  }

  @Patch(':id/reject')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(['ADMIN', 'SUPER_ADMIN'])
  rejectPost(
    @Body({ schema: rejectAchievementSchema }) payload: RejectAchievementDto,
    @Param('id') achievementId: string,
  ) {
    return this.achievementService.rejectAchievement(achievementId, payload);
  }

  @Patch(':id')
  @UseGuards(AuthGuard)
  edit(
    @Body({ schema: updateAchievementSchema }) payload: UpdateAchievementDto,
    @Param('id') achievementId: string,
    @Session() session: UserSession,
  ) {
    const createdById = session?.user?.id;
    return this.achievementService.edit(createdById, achievementId, payload);
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  deletePost(
    @Param('id') achievementId: string,
    @Session() session: UserSession,
  ) {
    const createdById = session?.user?.id;
    return this.achievementService.deleteAchievement(
      createdById,
      achievementId,
    );
  }
}

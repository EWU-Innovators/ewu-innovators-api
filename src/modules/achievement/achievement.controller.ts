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
    const authorId = session?.user?.id;
    return this.achievementService.create(authorId, payload);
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
    const authorId = session?.user?.id;
    return this.achievementService.findAllPending(authorId, query?.type);
  }

  @Get('rejected')
  @UseGuards(AuthGuard)
  findAllRejected(
    @Session() session: UserSession,
    @Query({ schema: achievementQueryShcema }) query: AchievementQueryDto,
  ) {
    const authorId = session?.user?.id;
    return this.achievementService.findAllRejeted(authorId, query?.type);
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
}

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
import { Roles } from '../../common/decorators/roles/roles.decorator.js';
import {
  AuthGuard,
  Session,
  type UserSession,
} from '@thallesp/nestjs-better-auth';
import { RolesGuard } from '../../common/guards/roles/roles.guard.js';
import { TeamProjectService } from './team-project.service.js';
import {
  type CreateTeamProjectDto,
  createTeamProjectSchema,
  type RejectTeamProjectDto,
  rejectTeamProjectSchema,
  type UpdateTeamProjectDto,
  updateTeamProjectSchema,
} from './team-project.validation.js';

@Controller('team-projects')
export class TeamProjectController {
  constructor(private readonly teamProjectService: TeamProjectService) {}

  @Post('/')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(['ADMIN', 'SUPER_ADMIN'])
  create(
    @Body({ schema: createTeamProjectSchema }) payload: CreateTeamProjectDto,
    @Session() session: UserSession,
  ) {
    const createdById = session?.user?.id;
    return this.teamProjectService.create(createdById, payload);
  }

  @Get('/')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(['ADMIN', 'SUPER_ADMIN'])
  findAll() {
    return this.teamProjectService.findAll();
  }

  @Get('published')
  findAllPublished() {
    return this.teamProjectService.findAllPublished();
  }

  @Get('pending')
  @UseGuards(AuthGuard)
  findAllPending(@Session() session: UserSession) {
    const createdById = session?.user?.id;
    return this.teamProjectService.findAllPending(createdById);
  }

  @Get('rejected')
  @UseGuards(AuthGuard)
  findAllRejected(@Session() session: UserSession) {
    const createdById = session?.user?.id;
    return this.teamProjectService.findAllRejected(createdById);
  }

  @Get('published/:id')
  getPublishedTeamProjectById(@Param('id') projectId: string) {
    return this.teamProjectService.getPublishedTeamProjectById(projectId);
  }

  @Get(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(['ADMIN', 'SUPER_ADMIN'])
  findById(@Param('id') projectId: string) {
    return this.teamProjectService.findById(projectId);
  }

  @Patch(':id/approve')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(['ADMIN', 'SUPER_ADMIN'])
  approveTeamProject(@Param('id') projectId: string) {
    return this.teamProjectService.approveTeamProject(projectId);
  }

  @Patch(':id/reject')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(['ADMIN', 'SUPER_ADMIN'])
  rejectTeamProject(
    @Body({ schema: rejectTeamProjectSchema }) payload: RejectTeamProjectDto,
    @Param('id') projectId: string,
  ) {
    return this.teamProjectService.rejectTeamProject(projectId, payload);
  }

  @Patch(':id')
  @UseGuards(AuthGuard)
  edit(
    @Body({ schema: updateTeamProjectSchema }) payload: UpdateTeamProjectDto,
    @Param('id') projectId: string,
    @Session() session: UserSession,
  ) {
    const createdById = session?.user?.id;
    return this.teamProjectService.edit(createdById, projectId, payload);
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  deleteTeamProject(
    @Param('id') projectId: string,
    @Session() session: UserSession,
  ) {
    const createdById = session?.user?.id;
    return this.teamProjectService.deleteTeamProject(createdById, projectId);
  }
}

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
import { ProjectService } from './project.service.js';
import {
  AuthGuard,
  type UserSession,
  Session,
  AllowAnonymous,
} from '@thallesp/nestjs-better-auth';
import { RolesGuard } from '../../common/guards/roles/roles.guard.js';
import { Roles } from '../../common/decorators/roles/roles.decorator.js';
import {
  type CreateProjectDto,
  createProjectSchema,
  type FeatureDto,
  featureSchema,
  type UpdateProjectDto,
  updateProjectSchema,
} from './project.validation.js';

@Controller('projects')
export class ProjectController {
  constructor(private readonly projectService: ProjectService) {}

  @Get('me')
  @UseGuards(AuthGuard)
  findAll(@Session() session: UserSession, @Query('featured') query: string) {
    const myId = session?.user?.id;

    return this.projectService.findAll(myId);
  }

  @Post()
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(['SUPER_ADMIN', 'ADMIN'])
  addProject(
    @Body({ schema: createProjectSchema }) payload: CreateProjectDto,
    @Session() session: UserSession,
  ) {
    const myId = session?.user?.id;

    return this.projectService.addProject(myId, payload);
  }

  @Get('featured')
  findFeatured() {
    return this.projectService.findAllFeatured();
  }

  @Get(':id')
  @UseGuards(AuthGuard)
  @AllowAnonymous()
  getProjectById(
    @Param('id') projectId: string,
    @Session() session: UserSession,
  ) {
    const myId = session?.user?.id;

    return this.projectService.getProjectById(projectId, myId);
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  deleteProject(
    @Param('id') projectId: string,
    @Session() session: UserSession,
  ) {
    const myId = session?.user?.id;

    return this.projectService.deleteProject(projectId, myId);
  }

  @Patch(':id')
  @UseGuards(AuthGuard)
  editProject(
    @Body({ schema: updateProjectSchema }) payload: UpdateProjectDto,
    @Param('id') projectId: string,
    @Session() session: UserSession,
  ) {
    const myId = session?.user?.id;

    return this.projectService.editProject(projectId, myId, payload);
  }

  @Patch(':id/toggle-feature')
  @UseGuards(AuthGuard)
  enableOrDisableFeatured(
    @Param('id') projectId: string,
    @Session() session: UserSession,
  ) {
    const myId = session?.user?.id;

    return this.projectService.toggleFeature(projectId, myId);
  }
}

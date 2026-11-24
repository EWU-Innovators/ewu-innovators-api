import {
  Body,
  Controller,
  ForbiddenException,
  Get,
  Param,
  Post,
  Query,
  Session,
  UseGuards,
} from '@nestjs/common';
import { ProjectService } from './project.service.js';
import { AuthGuard, type UserSession } from '@thallesp/nestjs-better-auth';
import { RolesGuard } from '../../common/guards/roles/roles.guard.js';
import { Roles } from '../../common/decorators/roles/roles.decorator.js';
import {
  type CreateProjectDto,
  createProjectSchema,
} from './project.validation.js';

@Controller('projects')
export class ProjectController {
  constructor(private readonly projectService: ProjectService) {}

  @Get('me')
  @UseGuards(AuthGuard)
  findAll(@Session() session: UserSession) {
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

  @Get(':id')
  findFeatured(@Param('id') id: string) {
    return this.projectService.findFeatured(id);
  }
}

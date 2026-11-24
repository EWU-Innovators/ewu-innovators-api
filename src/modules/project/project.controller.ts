import {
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
  @Get(':id')
  findFeatured(@Param('id') id: string) {
    return this.projectService.findFeatured(id);
  }
}

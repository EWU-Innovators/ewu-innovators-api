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
import { TeamShowcaseService } from './team-showcase.service.js';
import {
  type TeamShowcaseDto,
  teamShowcaseSchema,
  type UpdateTeamShowcaseDto,
  updateTeamShowcaseSchema,
} from './team-showcase.validation.js';
import { Roles } from '../../common/decorators/roles/roles.decorator.js';
import { AuthGuard } from '@thallesp/nestjs-better-auth';
import { RolesGuard } from '../../common/guards/roles/roles.guard.js';

@Controller('team-showcase')
export class TeamShowcaseController {
  constructor(private readonly teamShowcaseService: TeamShowcaseService) {}

  @Get('/')
  findAll() {
    return this.teamShowcaseService.findAll();
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    return this.teamShowcaseService.findById(id);
  }

  @UseGuards(AuthGuard, RolesGuard)
  @Roles(['SUPER_ADMIN', 'ADMIN'])
  @Post()
  create(@Body({ schema: teamShowcaseSchema }) payload: TeamShowcaseDto) {
    return this.teamShowcaseService.create(payload);
  }

  @UseGuards(AuthGuard, RolesGuard)
  @Roles(['SUPER_ADMIN', 'ADMIN'])
  @Patch(':id')
  edit(
    @Param('id') id: string,
    @Body({ schema: updateTeamShowcaseSchema }) payload: UpdateTeamShowcaseDto,
  ) {
    return this.teamShowcaseService.edit(id, payload);
  }

  @UseGuards(AuthGuard, RolesGuard)
  @Roles(['SUPER_ADMIN', 'ADMIN'])
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.teamShowcaseService.delete(id);
  }
}

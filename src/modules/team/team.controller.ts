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
import { TeamService } from './team.service.js';
import {
  type CreateMemberDto,
  createMemberSchema,
  type CreateTeamDto,
  createTeamSchema,
  type UpdateTeamDto,
  updateTeamSchema,
} from './team.validation.js';
import { AuthGuard } from '@thallesp/nestjs-better-auth';
import { TeamLeadOrAdminGuard } from '../../common/guards/team-lead-or-admin/team-lead-or-admin.guard.js';
import { RolesGuard } from '../../common/guards/roles/roles.guard.js';
import { Roles } from '../../common/decorators/roles/roles.decorator.js';

@Controller('teams')
export class TeamController {
  constructor(private readonly teamService: TeamService) {}

  @Get()
  findAll() {
    return this.teamService.findAll();
  }

  @Get(':slug')
  findBySlug(@Param('slug') slug: string) {
    return this.teamService.findBySlug(slug);
  }

  @Get(':teamId/members')
  findAllTeamMembersByTeamId(@Param('teamId') teamId: string) {
    return this.teamService.findAllTeamMembersByTeamId(teamId);
  }

  @Get(':teamId/members/:userId')
  findSingleTeamMemberByTeamIdAndMemberId(
    @Param() params: { teamId: string; userId: string },
  ) {
    const { teamId, userId } = params;
    return this.teamService.findSingleTeamMemberByTeamIdAndMemberId(
      teamId,
      userId,
    );
  }

  @Post()
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(['SUPER_ADMIN', 'ADMIN'])
  create(@Body({ schema: createTeamSchema }) payload: CreateTeamDto) {
    return this.teamService.create(payload);
  }

  @Patch(':id')
  @UseGuards(AuthGuard, TeamLeadOrAdminGuard)
  edit(
    @Body({ schema: updateTeamSchema }) payload: UpdateTeamDto,
    @Param('id') id: string,
  ) {
    return this.teamService.edit(id, payload);
  }
  @Delete(':id')
  @UseGuards(AuthGuard, TeamLeadOrAdminGuard)
  deleteTeam(@Param('id') id: string) {
    return this.teamService.deleteTeam(id);
  }

  @Post(':id/members')
  @UseGuards(AuthGuard, TeamLeadOrAdminGuard)
  addMember(
    @Param('id') teamId: string,
    @Body({ schema: createMemberSchema }) payload: CreateMemberDto,
  ) {
    return this.teamService.addMember(teamId, payload);
  }
}

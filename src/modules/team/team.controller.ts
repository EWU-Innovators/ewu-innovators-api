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
  type updateMemberRoleDto,
  updateMemberRoleSchema,
  type UpdateTeamDto,
  updateTeamSchema,
} from './team.validation.js';
import {
  AuthGuard,
  Session,
  type UserSession,
} from '@thallesp/nestjs-better-auth';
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

  @Get('me')
  @UseGuards(AuthGuard)
  findMyTeams(@Session() session: UserSession) {
    const currentUserId = session.user.id;

    return this.teamService.findMyTeams(currentUserId);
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

  @Patch(':teamId')
  @UseGuards(AuthGuard, TeamLeadOrAdminGuard)
  edit(
    @Body({ schema: updateTeamSchema }) payload: UpdateTeamDto,
    @Param('teamId') id: string,
  ) {
    return this.teamService.edit(id, payload);
  }
  @Delete(':teamId')
  @UseGuards(AuthGuard, TeamLeadOrAdminGuard)
  deleteTeam(@Param('teamId') id: string) {
    return this.teamService.deleteTeam(id);
  }

  @Post(':teamId/members')
  @UseGuards(AuthGuard, TeamLeadOrAdminGuard)
  addMember(
    @Param('teamId') teamId: string,
    @Body({ schema: createMemberSchema }) payload: CreateMemberDto,
  ) {
    return this.teamService.addMember(teamId, payload);
  }

  @Delete(':teamId/members/:userId')
  @UseGuards(AuthGuard, TeamLeadOrAdminGuard)
  removeMember(
    @Param() params: { teamId: string; userId: string },
    @Session() session: UserSession,
  ) {
    const { teamId, userId } = params;
    const currentUserId = session.user.id;

    return this.teamService.removeMember(teamId, userId, currentUserId);
  }

  @Patch(':teamId/members/:userId')
  @UseGuards(AuthGuard, TeamLeadOrAdminGuard)
  updateMemberPosition(
    @Param() params: { teamId: string; userId: string },
    @Session() session: UserSession,
    @Body({ schema: updateMemberRoleSchema }) payload: updateMemberRoleDto,
  ) {
    const { teamId, userId } = params;
    const currentUserId = session.user.id;

    return this.teamService.updateMemberPosition(
      teamId,
      userId,
      currentUserId,
      payload.position,
    );
  }
}

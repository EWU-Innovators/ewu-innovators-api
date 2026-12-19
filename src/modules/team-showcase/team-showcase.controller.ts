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
  async findAll() {
    return await this.teamShowcaseService.findAll();
  }

  @Get(':id')
  async findById(@Param('id') id: string) {
    return await this.teamShowcaseService.findById(id);
  }

  @UseGuards(AuthGuard, RolesGuard)
  @Roles(['SUPER_ADMIN', 'ADMIN'])
  @Post()
  async create(@Body({ schema: teamShowcaseSchema }) payload: TeamShowcaseDto) {
    return await this.teamShowcaseService.create(payload);
  }

  @UseGuards(AuthGuard, RolesGuard)
  @Roles(['SUPER_ADMIN', 'ADMIN'])
  @Patch(':id')
  async edit(
    @Param('id') id: string,
    @Body({ schema: updateTeamShowcaseSchema }) payload: UpdateTeamShowcaseDto,
  ) {
    return await this.teamShowcaseService.edit(id, payload);
  }

  @UseGuards(AuthGuard, RolesGuard)
  @Roles(['SUPER_ADMIN', 'ADMIN'])
  @Delete(':id')
  async delete(@Param('id') id: string) {
    return await this.teamShowcaseService.delete(id);
  }
}

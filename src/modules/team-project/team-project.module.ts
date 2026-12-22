import { Module } from '@nestjs/common';
import { TeamProjectController } from './team-project.controller.js';
import { TeamProjectService } from './team-project.service.js';
import { UserModule } from '../user/user.module.js';

@Module({
  imports: [UserModule],
  controllers: [TeamProjectController],
  providers: [TeamProjectService],
})
export class TeamProjectModule {}

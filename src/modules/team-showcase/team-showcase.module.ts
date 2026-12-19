import { Module } from '@nestjs/common';
import { TeamShowcaseController } from './team-showcase.controller.js';
import { TeamShowcaseService } from './team-showcase.service.js';

@Module({
  controllers: [TeamShowcaseController],
  providers: [TeamShowcaseService]
})
export class TeamShowcaseModule {}

import { Module } from '@nestjs/common';
import { RoleService } from './role.service.js';

@Module({
  providers: [RoleService],
  exports: [RoleService],
})
export class RoleModule {}

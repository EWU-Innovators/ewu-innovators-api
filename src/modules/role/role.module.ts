import { Module } from '@nestjs/common';
import { RoleService } from './role.service.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  providers: [RoleService],
  exports: [RoleService],
})
export class RoleModule {}

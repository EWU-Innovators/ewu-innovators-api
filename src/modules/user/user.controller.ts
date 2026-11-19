import { Controller, Get, Param } from '@nestjs/common';
import { UserService } from './user.service.js';
import { AllowAnonymous } from '@thallesp/nestjs-better-auth';

@Controller('users')
export class UserController {
  constructor(private readonly UserService: UserService) {}

  @Get()
  findAll() {
    return this.UserService.findAll();
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    return this.UserService.findById(id);
  }
}

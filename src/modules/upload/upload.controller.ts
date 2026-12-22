import {
  Controller,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { CloudinaryService } from '../cloudinary/cloudinary.service.js';
import { AuthGuard } from '@thallesp/nestjs-better-auth';
import { RolesGuard } from '../../common/guards/roles/roles.guard.js';
import { Roles } from '../../common/decorators/roles/roles.decorator.js';

@Controller('upload')
export class UploadController {
  constructor(private readonly cloudinaryService: CloudinaryService) {}

  @Post('user-image')
  @UseGuards(AuthGuard)
  @UseInterceptors(FileInterceptor('file'))
  async uploadUserImage(@UploadedFile() file: Express.Multer.File) {
    return await this.cloudinaryService.uploadUserImage(file);
  }

  @Post('post-image')
  @UseGuards(AuthGuard)
  @UseInterceptors(FileInterceptor('file'))
  async uploadPostImage(@UploadedFile() file: Express.Multer.File) {
    return await this.cloudinaryService.uploadPostImage(file);
  }

  @Post('banner-image')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(['SUPER_ADMIN', 'ADMIN'])
  @UseInterceptors(FileInterceptor('file'))
  async uploadBannerImage(@UploadedFile() file: Express.Multer.File) {
    return await this.cloudinaryService.uploadBannerImage(file);
  }

  @Post('achievement-image')
  @UseGuards(AuthGuard)
  @UseInterceptors(FileInterceptor('file'))
  async uploadAchievementImage(@UploadedFile() file: Express.Multer.File) {
    return await this.cloudinaryService.uploadAchievementImage(file);
  }

  @Post('project-image')
  @UseGuards(AuthGuard)
  @UseInterceptors(FileInterceptor('file'))
  async uploadProjectImage(@UploadedFile() file: Express.Multer.File) {
    return await this.cloudinaryService.uploadProjectImage(file);
  }

  @Post('team-showcase-image')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(['SUPER_ADMIN'])
  @UseInterceptors(FileInterceptor('file'))
  async uploadTeamShowcaseImage(@UploadedFile() file: Express.Multer.File) {
    return await this.cloudinaryService.uploadTeamMembersImage(file);
  }

  @Post('cover-image')
  @UseGuards(AuthGuard)
  @UseInterceptors(FileInterceptor('file'))
  async uploadProfileCoverImage(@UploadedFile() file: Express.Multer.File) {
    return await this.cloudinaryService.uploadProfileCoverImage(file);
  }

  @Post('member-project-image')
  @UseGuards(AuthGuard)
  @UseInterceptors(FileInterceptor('file'))
  async uploadMemberProjectImage(@UploadedFile() file: Express.Multer.File) {
    return await this.cloudinaryService.uploadMemberProjectImage(file);
  }

  @Post('team-cover-image')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(['SUPER_ADMIN', 'ADMIN'])
  @UseInterceptors(FileInterceptor('file'))
  async uploadTeamCoverImage(@UploadedFile() file: Express.Multer.File) {
    return await this.cloudinaryService.uploadTeamCoverImage(file);
  }

  @Post('team-project-image')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(['SUPER_ADMIN', 'ADMIN'])
  @UseInterceptors(FileInterceptor('file'))
  async uploadTeamProjectImage(@UploadedFile() file: Express.Multer.File) {
    return await this.cloudinaryService.uploadTeamProjectImage(file);
  }
}

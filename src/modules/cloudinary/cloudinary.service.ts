import 'multer';
import { Injectable } from '@nestjs/common';
import { UploadApiErrorResponse, UploadApiResponse, v2 } from 'cloudinary';
import { Readable } from 'node:stream';

@Injectable()
export class CloudinaryService {
  async uploadImage(
    file: Express.Multer.File,
    path: string,
  ): Promise<UploadApiResponse | UploadApiErrorResponse> {
    return new Promise((resolve, reject) => {
      const upload = v2.uploader.upload_stream(
        { folder: `ewu-innovators/${path}` },
        (error, result) => {
          if (error) return reject(error);
          if (!result)
            return reject(
              new Error('Cloudinary upload failed: no result returned'),
            );
          resolve(result);
        },
      );

      const stream = Readable.from(file.buffer);
      stream.pipe(upload);
    });
  }

  async uploadUserImage(file: Express.Multer.File) {
    return this.uploadImage(file, 'users');
  }

  async uploadPostImage(file: Express.Multer.File) {
    return this.uploadImage(file, 'posts');
  }

  async uploadBannerImage(file: Express.Multer.File) {
    return this.uploadImage(file, 'banners');
  }
  async uploadProjectImage(file: Express.Multer.File) {
    return this.uploadImage(file, 'projects');
  }
  async uploadAchievementImage(file: Express.Multer.File) {
    return this.uploadImage(file, 'achievements');
  }
  async uploadTeamMembersImage(file: Express.Multer.File) {
    return this.uploadImage(file, 'team-members');
  }
  async uploadProfileCoverImage(file: Express.Multer.File) {
    return this.uploadImage(file, 'cover-image');
  }
  async uploadMemberProjectImage(file: Express.Multer.File) {
    return this.uploadImage(file, 'member-projects');
  }
  async uploadTeamCoverImage(file: Express.Multer.File) {
    return this.uploadImage(file, 'team-cover-image');
  }
  async uploadTeamProjectImage(file: Express.Multer.File) {
    return this.uploadImage(file, 'team-projects');
  }
}

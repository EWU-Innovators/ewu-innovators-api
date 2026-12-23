import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from '@thallesp/nestjs-better-auth';
import { auth } from './lib/auth.js';
import { UserModule } from './modules/user/user.module.js';
import { PrismaModule } from './modules/prisma/prisma.module.js';
import { RoleModule } from './modules/role/role.module.js';
import { ProfileModule } from './modules/profile/profile.module.js';
import { PostModule } from './modules/post/post.module.js';
import { TeamModule } from './modules/team/team.module.js';
import { CloudinaryModule } from './modules/cloudinary/cloudinary.module.js';
import { UploadModule } from './modules/upload/upload.module.js';
import { ProjectModule } from './modules/member-project/project.module.js';
import { AchievementModule } from './modules/achievement/achievement.module.js';
import { MailModule } from './modules/mail/mail.module.js';
import { TeamShowcaseModule } from './modules/team-showcase/team-showcase.module.js';
import { TeamProjectModule } from './modules/team-project/team-project.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    AuthModule.forRoot({
      auth,
      disableGlobalAuthGuard: true,
      bodyParser: {
        json: { limit: '2mb' },
        urlencoded: { limit: '2mb', extended: true },
        rawBody: true,
      },
    }),
    UserModule,
    PrismaModule,
    RoleModule,
    ProfileModule,
    PostModule,
    TeamModule,
    CloudinaryModule,
    UploadModule,
    ProjectModule,
    AchievementModule,
    MailModule,
    TeamShowcaseModule,
    TeamProjectModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

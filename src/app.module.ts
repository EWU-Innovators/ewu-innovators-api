import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from '@thallesp/nestjs-better-auth';
import { auth } from './lib/auth.js';
import { UserModule } from './modules/user/user.module.js';
import { PrismaModule } from './modules/prisma/prisma.module.js';
import { RoleModule } from './modules/role/role.module.js';
import { ProfileService } from './modules/profile/profile.service.js';
import { ProfileModule } from './modules/profile/profile.module.js';
import { PostModule } from './modules/post/post.module.js';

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
  ],
  controllers: [AppController],
  providers: [AppService, ProfileService],
})
export class AppModule {}

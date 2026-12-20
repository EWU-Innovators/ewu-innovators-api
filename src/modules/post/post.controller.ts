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
import { PostService } from './post.service.js';
import {
  AllowAnonymous,
  AuthGuard,
  Session,
  type UserSession,
} from '@thallesp/nestjs-better-auth';
import { RolesGuard } from '../../common/guards/roles/roles.guard.js';
import {
  type CreatePostDto,
  createPostSchema,
  type CreateRejectionDto,
  createRejectionSchema,
  type UpdatePostDto,
  updatePostSchema,
} from './post.validation.js';
import { Roles } from '../../common/decorators/roles/roles.decorator.js';

@Controller('posts')
export class PostController {
  constructor(private readonly postService: PostService) {}

  @Post('/')
  @UseGuards(AuthGuard)
  create(
    @Body({ schema: createPostSchema }) payload: CreatePostDto,
    @Session() session: UserSession,
  ) {
    const authorId = session?.user?.id;
    return this.postService.create(authorId, payload);
  }

  @Get('/')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(['ADMIN', 'SUPER_ADMIN'])
  findAll() {
    return this.postService.findAll();
  }

  @Get('published')
  findAllPublished() {
    return this.postService.findAllPublished();
  }

  @Get('pending')
  @UseGuards(AuthGuard)
  findAllPending(@Session() session: UserSession) {
    const authorId = session?.user?.id;
    return this.postService.findAllPending(authorId);
  }

  @Get('rejected')
  @UseGuards(AuthGuard)
  findAllRejected(@Session() session: UserSession) {
    const authorId = session?.user?.id;
    return this.postService.findAllRejeted(authorId);
  }

  @Get('published/:id')
  getPublishedPostById(@Param('id') projectId: string) {
    return this.postService.getPublishedPostById(projectId);
  }

  @Get('slug/:slug')
  findBySlug(@Param('slug') slug: string) {
    return this.postService.findBySlug(slug);
  }

  @Get(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(['ADMIN', 'SUPER_ADMIN'])
  findById(@Param('id') projectId: string) {
    return this.postService.findById(projectId);
  }

  @Patch(':id/approve')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(['ADMIN', 'SUPER_ADMIN'])
  approvePost(@Param('id') postId: string) {
    return this.postService.approvePost(postId);
  }

  @Patch(':id/reject')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(['ADMIN', 'SUPER_ADMIN'])
  rejectPost(
    @Body({ schema: createRejectionSchema }) payload: CreateRejectionDto,
    @Param('id') postId: string,
  ) {
    return this.postService.rejectPost(postId, payload);
  }

  @Patch(':id')
  @UseGuards(AuthGuard)
  edit(
    @Body({ schema: updatePostSchema }) payload: UpdatePostDto,
    @Param('id') postId: string,
    @Session() session: UserSession,
  ) {
    const authorId = session?.user?.id;
    return this.postService.edit(authorId, postId, payload);
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  deletePost(@Param('id') postId: string, @Session() session: UserSession) {
    const authorId = session?.user?.id;
    return this.postService.deletePost(authorId, postId);
  }
}

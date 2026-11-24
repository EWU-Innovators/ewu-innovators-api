import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreatePostDto } from './post.validation.js';
import slug from 'slug';
import { UserService } from '../user/user.service.js';
import { ContentStatus } from '../../generated/prisma/enums.js';

@Injectable()
export class PostService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly userService: UserService,
  ) {}

  async create(authorId: string, payload: CreatePostDto) {
    const authorRole = await this.userService.getUserRole(authorId);

    let postStatus: ContentStatus = 'PENDING';
    if (authorRole === 'SUPER_ADMIN' || authorRole === 'ADMIN') {
      postStatus = 'PUBLISHED';
    }

    return await this.prisma.post.create({
      data: {
        ...payload,
        status: postStatus,
        slug: slug(payload.title),
        authorId,
      },
    });
  }

  async findAllPublished() {
    return await this.prisma.post.findMany({
      where: {
        status: 'PUBLISHED',
      },
      include: {
        author: {
          select: {
            name: true,
            email: true,
            role: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
    });
  }

  async findAllPending() {
    return await this.prisma.post.findMany({
      where: {
        status: 'PENDING',
      },
      include: {
        author: {
          select: {
            name: true,
            email: true,
            role: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
    });
  }

  async findById(postId: string) {
    return await this.prisma.post.findUnique({
      where: {
        id: postId,
      },
    });
  }

  async approvePost(postId: string) {
    const post = await this.findById(postId);

    if (post?.status === 'PUBLISHED') {
      throw new BadRequestException('The post is already published');
    }

    return this.prisma.post.update({
      where: {
        id: postId,
        status: 'PENDING',
      },
      data: {
        status: 'PUBLISHED',
      },
    });
  }
}

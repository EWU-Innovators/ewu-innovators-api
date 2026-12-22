import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import {
  CreatePostDto,
  CreateRejectionDto,
  UpdatePostDto,
} from './post.validation.js';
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
    const adminRole = ['ADMIN', 'SUPER_ADMIN'];
    if (adminRole.includes(authorRole)) {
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

  async findAll() {
    return await this.prisma.post.findMany({
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        author: {
          select: {
            name: true,
            image: true,
            email: true,
            profile: {
              select: {
                username: true,
                designation: true,
              },
            },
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

  async findAllPublished() {
    return await this.prisma.post.findMany({
      orderBy: {
        createdAt: 'desc',
      },
      where: {
        status: 'PUBLISHED',
      },
      include: {
        author: {
          select: {
            name: true,
            image: true,
            email: true,
            profile: {
              select: {
                username: true,
                designation: true,
              },
            },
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

  async findByStatus(authorId: string, status: ContentStatus) {
    const authorRole = await this.userService.getUserRole(authorId);

    const adminRole = ['ADMIN', 'SUPER_ADMIN'];
    if (adminRole.includes(authorRole)) {
      return await this.prisma.post.findMany({
      orderBy: {
        createdAt: 'desc',
      },
        where: {
          status,
        },
        include: {
          author: {
            select: {
              name: true,
              image: true,
              email: true,
              profile: {
                select: {
                  username: true,
                  designation: true,
                },
              },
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

    return await this.prisma.post.findMany({
      orderBy: {
        createdAt: 'desc',
      },
      where: {
        status,
        authorId,
      },
      include: {
        author: {
          select: {
            name: true,
            image: true,
            email: true,
            profile: {
              select: {
                username: true,
                designation: true,
              },
            },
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

  async findAllPending(authorId: string) {
    return await this.findByStatus(authorId, 'PENDING');
  }

  async findAllRejeted(authorId: string) {
    return await this.findByStatus(authorId, 'REJECTED');
  }

  async findById(postId: string) {
    const post = await this.prisma.post.findUnique({
      where: {
        id: postId,
      },
      include: {
        author: {
          select: {
            name: true,
            image: true,
            email: true,
            profile: {
              select: {
                username: true,
                designation: true,
              },
            },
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

    if (!post) {
      throw new NotFoundException('Post not found');
    }
    return post;
  }

  async findBySlug(slug: string) {
    const post = await this.prisma.post.findUnique({
      where: {
        slug,
        status: 'PUBLISHED',
      },
      include: {
        author: {
          select: {
            name: true,
            image: true,
            email: true,
            profile: {
              select: {
                username: true,
                designation: true,
              },
            },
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

    if (!post) {
      throw new NotFoundException('Post not found');
    }
    return post;
  }

  async getPublishedPostById(postId: string) {
    const post = await this.prisma.post.findUnique({
      where: {
        id: postId,
        status: 'PUBLISHED',
      },
      include: {
        author: {
          select: {
            name: true,
            image: true,
            email: true,
            profile: {
              select: {
                username: true,
                designation: true,
              },
            },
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

    if (!post) {
      throw new NotFoundException('Post not found');
    }

    return post;
  }

  async approvePost(achievementId: string) {
    const post = await this.findById(achievementId);

    if (post?.status === 'PUBLISHED') {
      throw new BadRequestException('The post is already published');
    }

    return this.prisma.post.update({
      where: {
        id: achievementId,
        status: 'PENDING',
      },
      data: {
        status: 'PUBLISHED',
      },
    });
  }

  async rejectPost(postId: string, payload: CreateRejectionDto) {
    const post = await this.findById(postId);

    if (post?.status === 'REJECTED') {
      throw new BadRequestException('The post is already rejected');
    }

    return this.prisma.post.update({
      where: {
        id: postId,
        status: 'PENDING',
      },
      data: {
        status: 'REJECTED',
        reasonForRejection: payload!.reasonForRejection,
      },
    });
  }

  async edit(authorId: string, postId: string, payload: UpdatePostDto) {
    const post = await this.findById(postId);

    let baseSlug = post.slug;
    if (payload.title) {
      baseSlug = slug(payload.title);
    }

    if (authorId !== post.authorId) {
      throw new ForbiddenException('You are not the author of this post');
    }

    const authorRole = await this.userService.getUserRole(authorId);

    const adminRole = ['ADMIN', 'SUPER_ADMIN'];

    if (adminRole.includes(authorRole)) {
      return await this.prisma.post.update({
        where: {
          id: postId,
          authorId,
        },
        data: {
          ...payload,
          slug: baseSlug,
        },
      });
    }

    return await this.prisma.post.update({
      where: {
        id: postId,
        authorId,
      },
      data: {
        ...payload,
        slug: baseSlug,
        status: 'PENDING',
        reasonForRejection: null,
      },
    });
  }

  async deletePost(authorId: string, postId: string) {
    const post = await this.findById(postId);

    const authorRole = await this.userService.getUserRole(authorId);

    const adminRole = ['ADMIN', 'SUPER_ADMIN'];
    if (adminRole.includes(authorRole) || authorId === post.authorId) {
      return await this.prisma.post.delete({
        where: {
          id: postId,
        },
      });
    }

    throw new ForbiddenException(
      "You are not the author or you don't have the permission to delete this post",
    );
  }
}

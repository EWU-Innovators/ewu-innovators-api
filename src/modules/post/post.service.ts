import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreatePostDto } from './post.validation.js';
import slug from 'slug';

@Injectable()
export class PostService {
  constructor(private readonly prisma: PrismaService) {}

  create(authorId: string, payload: CreatePostDto) {
    return this.prisma.post.create({
      data: {
        ...payload,
        slug: slug(payload.title),
        authorId,
      },
    });
  }
}

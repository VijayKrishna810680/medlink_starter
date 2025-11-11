
import { Body, Controller, Get, Param, Post as HttpPost } from '@nestjs/common';
import { PrismaService } from '../../services/prisma.service';

@Controller('posts')
export class PostsController {
  constructor(private prisma: PrismaService) {}

  @HttpPost()
  async create(@Body() body: any) {
    const { userId, type, text } = body;
    const post = await this.prisma.post.create({ data: { userId, type, text } });
    return { post };
  }

  @Get()
  async feed() {
    const posts = await this.prisma.post.findMany({ take: 50, orderBy: { createdAt: 'desc' } , include: { user: true }});
    return { posts };
  }

  @Get(':id')
  async get(@Param('id') id: string) {
    const post = await this.prisma.post.findUnique({ where: { id }, include: { media: true, comments: true } });
    return { post };
  }
}

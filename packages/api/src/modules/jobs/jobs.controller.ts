
import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { PrismaService } from '../../services/prisma.service';

@Controller('jobs')
export class JobsController {
  constructor(private prisma: PrismaService) {}

  @Post()
  async create(@Body() body: any) {
    const { title, type, city, specialty, description } = body;
    const job = await this.prisma.job.create({ data: { title, type, city, specialty, description } });
    return { job };
  }

  @Get()
  async list() {
    const jobs = await this.prisma.job.findMany({ take: 50, orderBy: { createdAt: 'desc' } });
    return { jobs };
  }

  @Get(':id')
  async get(@Param('id') id: string) {
    const job = await this.prisma.job.findUnique({ where: { id } });
    return { job };
  }
}

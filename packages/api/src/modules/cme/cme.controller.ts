
import { Body, Controller, Get, Post } from '@nestjs/common';
import { PrismaService } from '../../services/prisma.service';

@Controller('cme')
export class CmeController {
  constructor(private prisma: PrismaService) {}

  @Post()
  async create(@Body() body: any) {
    const { title, date, mode, credits, url } = body;
    const cme = await this.prisma.cME.create({ data: { title, date: new Date(date), mode, credits, url } as any});
    return { cme };
  }

  @Get()
  async list() {
    const cme = await this.prisma.cME.findMany({ orderBy: { date: 'asc' } });
    return { cme };
  }
}

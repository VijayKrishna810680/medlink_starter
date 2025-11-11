
import { Controller, Get, Param } from '@nestjs/common';
import { PrismaService } from '../../services/prisma.service';

@Controller('users')
export class UsersController {
  constructor(private prisma: PrismaService) {}

  @Get(':id')
  async get(@Param('id') id: string) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    return { user };
  }

  @Get()
  async list() {
    const users = await this.prisma.user.findMany({ take: 50, orderBy: { createdAt: 'desc' } });
    return { users };
  }
}

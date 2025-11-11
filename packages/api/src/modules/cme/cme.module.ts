
import { Module } from '@nestjs/common';
import { CmeController } from './cme.controller';
import { PrismaService } from '../../services/prisma.service';

@Module({
  controllers: [CmeController],
  providers: [PrismaService],
})
export class CmeModule {}

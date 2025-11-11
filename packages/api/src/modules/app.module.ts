import { Module } from '@nestjs/common';
import { PrismaService } from '../services/prisma.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { PostsModule } from './posts/posts.module';
import { JobsModule } from './jobs/jobs.module';
import { CmeModule } from './cme/cme.module';
import { VerificationModule } from './verification/verification.module';
import { AdminModule } from './admin/admin.module';

@Module({
  imports: [
    AuthModule,
    UsersModule,
    PostsModule,
    JobsModule,
    CmeModule,
    VerificationModule,
    AdminModule,
  ],
  providers: [PrismaService],
})
export class AppModule {}

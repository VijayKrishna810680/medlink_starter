
import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../../services/prisma.service';
import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService) {}

  async register({ name, email, phone, password }:
    { name: string, email?: string, phone?: string, password: string }) {
    if (!email && !phone) throw new BadRequestException('email or phone required');
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await this.prisma.user.create({
      data: { name, email, phone, passwordHash }
    });
    const token = this.sign(user.id);
    return { user, token };
  }

  async login({ email, phone, password }:
    { email?: string, phone?: string, password: string }) {
    const user = await this.prisma.user.findFirst({ where: { OR: [{ email }, { phone }] } });
    if (!user) throw new UnauthorizedException('invalid credentials');
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) throw new UnauthorizedException('invalid credentials');
    return { user, token: this.sign(user.id) };
  }

  private sign(userId: string) {
    const secret = process.env.JWT_SECRET || 'secret';
    return jwt.sign({ sub: userId }, secret, { expiresIn: '7d' });
  }
}

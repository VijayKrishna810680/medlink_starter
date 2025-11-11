
import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(@Body() body: any) {
    const { name, email, phone, password } = body;
    return this.authService.register({ name, email, phone, password });
  }

  @Post('login')
  async login(@Body() body: any) {
    const { email, phone, password } = body;
    return this.authService.login({ email, phone, password });
  }
}

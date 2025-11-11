import { Controller, Get, Post, Body } from '@nestjs/common';

@Controller('admin')
export class AdminController {
  @Get('queue')
  getQueue() {
    // TODO: Return admin queue
    return { queue: [] };
  }

  @Post('action')
  takeAction(@Body() body: any) {
    // TODO: Admin action logic
    return { result: 'success' };
  }
}

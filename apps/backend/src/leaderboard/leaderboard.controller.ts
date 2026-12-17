import { Controller, Get, UseGuards } from '@nestjs/common';
import { SuperAdminGuard } from '../admin/super-admin.guard';
import { LeaderboardService } from './leaderboard.service';

@Controller('admin/leaderboard')
@UseGuards(SuperAdminGuard)
export class LeaderboardController {
  constructor(private readonly leaderboard: LeaderboardService) {}

  @Get()
  async get() {
    return { rows: await this.leaderboard.getLeaderboard() };
  }
}

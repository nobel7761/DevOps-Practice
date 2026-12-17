import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { SuperAdminGuard } from '../admin/super-admin.guard';
import {
  ContentProgress,
  ContentProgressSchema,
} from '../progress/schemas/content-progress.schema';
import { UsersModule } from '../users/users.module';
import { LeaderboardController } from './leaderboard.controller';
import { LeaderboardService } from './leaderboard.service';

@Module({
  imports: [
    UsersModule,
    MongooseModule.forFeature([
      { name: ContentProgress.name, schema: ContentProgressSchema },
    ]),
  ],
  controllers: [LeaderboardController],
  providers: [LeaderboardService, SuperAdminGuard],
})
export class LeaderboardModule {}

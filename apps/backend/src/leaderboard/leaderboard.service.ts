import { Inject, Injectable, Optional } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  ContentProgress,
  ContentProgressDocument,
} from '../progress/schemas/content-progress.schema';
import { UsersService } from '../users/users.service';
import { computeStreaks, type Streaks } from './streak';

export const LEADERBOARD_CLOCK = 'LEADERBOARD_CLOCK';

export interface LeaderboardRow {
  userId: string;
  name: string;
  email: string;
  courseIds: string[];
  completedKeys: string[];
  totalCompleted: number;
  streak: Streaks;
  lastActiveAt: Date | null;
}

type ProgressRow = { userId: string; key: string; updatedAt: Date };

@Injectable()
export class LeaderboardService {
  constructor(
    private readonly users: UsersService,
    @InjectModel(ContentProgress.name)
    private readonly progressModel: Model<ContentProgressDocument>,
    @Optional()
    @Inject(LEADERBOARD_CLOCK)
    private readonly now = () => new Date(),
  ) {}

  /** Approved members ranked by completed items, then by live streak. */
  async getLeaderboard(): Promise<LeaderboardRow[]> {
    const members = await this.users.listMembers('approved');
    if (!members.length) return [];

    const ids = members.map((m) => String(m._id));
    const rows = (await this.progressModel
      .find({ userId: { $in: ids }, completed: true })
      .lean()
      .exec()) as unknown as ProgressRow[];

    const byUser = new Map<string, ProgressRow[]>();
    for (const r of rows)
      byUser.set(r.userId, [...(byUser.get(r.userId) ?? []), r]);

    return members
      .map((m) => this.toRow(m, byUser.get(String(m._id)) ?? []))
      .sort(
        (a, b) =>
          b.totalCompleted - a.totalCompleted ||
          b.streak.current - a.streak.current,
      );
  }

  private toRow(
    m: {
      _id: unknown;
      firstName: string;
      lastName: string;
      email: string;
      courseIds?: string[];
    },
    rows: ProgressRow[],
  ): LeaderboardRow {
    const dates = rows.map((r) => new Date(r.updatedAt));
    const last = dates.length
      ? new Date(Math.max(...dates.map((d) => d.getTime())))
      : null;
    return {
      userId: String(m._id),
      name: `${m.firstName} ${m.lastName}`,
      email: m.email,
      courseIds: m.courseIds ?? [],
      completedKeys: [...new Set(rows.map((r) => r.key))],
      totalCompleted: new Set(rows.map((r) => r.key)).size,
      streak: computeStreaks(dates, this.now()),
      lastActiveAt: last,
    };
  }
}

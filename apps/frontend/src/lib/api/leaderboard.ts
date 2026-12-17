import client from "@/lib/api/client";

export interface LeaderboardUser {
  userId: string;
  name: string;
  email: string;
  courseIds: string[];
  completedKeys: string[];
  totalCompleted: number;
  streak: {
    current: number;
    longest: number;
    activeDays: number;
    lastActiveDay: string | null;
  };
  lastActiveAt: string | null;
}

export const leaderboardApi = {
  get: () =>
    client
      .get<{ rows: LeaderboardUser[] }>("/admin/leaderboard")
      .then((r) => r.data.rows),
};

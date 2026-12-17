"use client";

import { useEffect, useState } from "react";
import { authErrorMessage } from "@/lib/api/auth";
import { leaderboardApi, type LeaderboardUser } from "@/lib/api/leaderboard";

export function useLeaderboard() {
  const [rows, setRows] = useState<LeaderboardUser[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    leaderboardApi
      .get()
      .then(setRows)
      .catch((e) => setError(authErrorMessage(e)));
  }, []);
  return { rows, error };
}

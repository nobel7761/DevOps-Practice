"use client";

import AdminNav from "@/components/admin/AdminNav";
import Loader from "@/components/shared/Loader";
import LeaderboardTable from "./LeaderboardTable";
import { useLeaderboard } from "./useLeaderboard";

function LeaderboardContent() {
  const { rows, error } = useLeaderboard();
  if (error) return <p className="text-sm text-destructive">{error}</p>;
  if (!rows) return <Loader className="mx-auto mt-12" />;
  if (!rows.length) {
    return <p className="text-muted-foreground">No approved learners yet.</p>;
  }
  return <LeaderboardTable rows={rows} />;
}

/** Super-admin leaderboard (the /admin layout already blocks everyone else). */
export default function LeaderboardScreen() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="mb-4 text-2xl font-semibold">Admin</h1>
      <AdminNav />
      <LeaderboardContent />
    </main>
  );
}

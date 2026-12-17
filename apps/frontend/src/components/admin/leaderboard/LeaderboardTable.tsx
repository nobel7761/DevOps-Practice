"use client";

import { useState } from "react";
import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/shared/shadcn";
import type { LeaderboardUser } from "@/lib/api/leaderboard";
import RankBadge from "./RankBadge";
import StreakBadge from "./StreakBadge";
import UserProgressDialog from "./UserProgressDialog";
import { useUserCourses } from "./useUserCourses";

const lastActive = (iso: string | null) =>
  iso ? new Date(iso).toLocaleDateString() : "Never";

function LeaderboardRow({
  user,
  rank,
  onOpen,
}: {
  user: LeaderboardUser;
  rank: number;
  onOpen: (u: LeaderboardUser) => void;
}) {
  const courses = useUserCourses(user);
  const best = courses.reduce<(typeof courses)[number] | null>(
    (top, c) => (!top || c.summary.percent > top.summary.percent ? c : top),
    null,
  );
  return (
    <TableRow>
      <TableCell>
        <RankBadge rank={rank} />
      </TableCell>
      <TableCell>
        <div className="font-medium">{user.name}</div>
        <div className="text-xs text-muted-foreground">{user.email}</div>
      </TableCell>
      <TableCell>{user.totalCompleted}</TableCell>
      <TableCell>
        {best
          ? `${best.entry.course.courseTitle} · ${best.summary.percent}%`
          : "Not started"}
      </TableCell>
      <TableCell>
        <StreakBadge
          current={user.streak.current}
          longest={user.streak.longest}
        />
      </TableCell>
      <TableCell>{lastActive(user.lastActiveAt)}</TableCell>
      <TableCell className="text-right">
        <Button size="sm" variant="outline" onClick={() => onOpen(user)}>
          Details
        </Button>
      </TableCell>
    </TableRow>
  );
}

export default function LeaderboardTable({
  rows,
}: {
  rows: LeaderboardUser[];
}) {
  const [selected, setSelected] = useState<LeaderboardUser | null>(null);
  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12">#</TableHead>
            <TableHead>Learner</TableHead>
            <TableHead>Completed</TableHead>
            <TableHead>Top course</TableHead>
            <TableHead>Streak</TableHead>
            <TableHead>Last active</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((u, i) => (
            <LeaderboardRow
              key={u.userId}
              user={u}
              rank={i + 1}
              onOpen={setSelected}
            />
          ))}
        </TableBody>
      </Table>
      {selected && (
        <UserProgressDialog user={selected} onClose={() => setSelected(null)} />
      )}
    </>
  );
}

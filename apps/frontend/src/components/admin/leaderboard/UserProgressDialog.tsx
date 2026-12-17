"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/shared/shadcn";
import type { LeaderboardUser } from "@/lib/api/leaderboard";
import CourseProgressCard from "./CourseProgressCard";
import StreakBadge from "./StreakBadge";
import { useUserCourses } from "./useUserCourses";

export default function UserProgressDialog({
  user,
  onClose,
}: {
  user: LeaderboardUser;
  onClose: () => void;
}) {
  const courses = useUserCourses(user);
  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[85vh] overflow-x-hidden overflow-y-auto sm:max-w-2xl [&>*]:min-w-0">
        <DialogHeader>
          <DialogTitle>{user.name}</DialogTitle>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>{user.email}</span>
            <StreakBadge
              current={user.streak.current}
              longest={user.streak.longest}
            />
            <span>{user.streak.activeDays} active days</span>
          </div>
        </DialogHeader>
        {courses.length ? (
          courses.map((row) => (
            <CourseProgressCard key={row.entry.id} row={row} />
          ))
        ) : (
          <p className="text-sm text-muted-foreground">
            No lessons completed yet.
          </p>
        )}
      </DialogContent>
    </Dialog>
  );
}

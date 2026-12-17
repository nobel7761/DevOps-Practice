import { useMemo } from "react";
import type { LeaderboardUser } from "@/lib/api/leaderboard";
import { courseRegistry } from "@/lib/data/courses/registry";
import { coursesWithProgress } from "@/lib/data/courses/user-course-progress";

/** Courses a leaderboard user has started, from their completed keys. */
export function useUserCourses(user: LeaderboardUser) {
  return useMemo(
    () =>
      coursesWithProgress(
        courseRegistry,
        new Set(user.completedKeys),
        (entry) => user.courseIds.includes(entry.id),
      ),
    [user],
  );
}

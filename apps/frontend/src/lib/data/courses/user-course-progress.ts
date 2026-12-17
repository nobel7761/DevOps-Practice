import type { CourseSummary } from "@/lib/data/course-modules";
import { mergeProgressIntoCourse } from "@/lib/data/merge-progress";
import type { CourseRegistryEntry } from "./registry";

export interface UserCourseSummary {
  done: number;
  total: number;
  percent: number;
  /** Last module (in course order) with any completed item. */
  furthest: { milestone: string; module: string } | null;
  /** Modules (topics) with every item completed. */
  completedTopics: string[];
  /** Modules (topics) with some, but not all, items completed. */
  startedTopics: string[];
}

/** Course data ships with some items pre-marked completed (the author's snapshot) — not this user's progress. */
function withoutSnapshotProgress(course: CourseSummary): CourseSummary {
  return {
    ...course,
    milestones: course.milestones.map((m) => ({
      ...m,
      modules: m.modules.map((mod) => ({
        ...mod,
        contents: mod.contents.map((c) => ({ ...c, completed: false })),
      })),
    })),
  };
}

/** One user's position in one course, from their completed keys. */
export function summarizeUserCourse(
  course: CourseSummary,
  completedKeys: Set<string>,
): UserCourseSummary {
  const merged = mergeProgressIntoCourse(
    withoutSnapshotProgress(course),
    completedKeys,
  );
  let done = 0;
  let total = 0;
  let furthest: UserCourseSummary["furthest"] = null;
  const completedTopics: string[] = [];
  const startedTopics: string[] = [];

  for (const milestone of merged.milestones) {
    for (const mod of milestone.modules) {
      const moduleDone = mod.contents.filter((c) => c.completed).length;
      done += moduleDone;
      total += mod.contents.length;
      if (moduleDone === 0) continue;
      furthest = { milestone: milestone.title, module: mod.title };
      (moduleDone === mod.contents.length
        ? completedTopics
        : startedTopics
      ).push(mod.title);
    }
  }

  return {
    done,
    total,
    percent: total ? Math.round((done / total) * 100) : 0,
    furthest,
    completedTopics,
    startedTopics,
  };
}

export interface UserCourseRow {
  entry: CourseRegistryEntry;
  summary: UserCourseSummary;
}

/** The accessible courses a user has actually started, each with their summary. */
export function coursesWithProgress(
  registry: CourseRegistryEntry[],
  completedKeys: Set<string>,
  canAccess: (entry: CourseRegistryEntry) => boolean,
): UserCourseRow[] {
  return registry
    .filter(canAccess)
    .map((entry) => ({
      entry,
      summary: summarizeUserCourse(entry.course, completedKeys),
    }))
    .filter((row) => row.summary.done > 0);
}

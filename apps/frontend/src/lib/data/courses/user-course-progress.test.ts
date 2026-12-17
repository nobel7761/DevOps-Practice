import { describe, expect, it } from "vitest";
import type { CourseSummary } from "@/lib/data/course-modules";
import {
  coursesWithProgress,
  summarizeUserCourse,
} from "./user-course-progress";

const item = (contentId: string) => ({
  type: "pre_class" as const,
  title: contentId,
  completed: false,
  contentId,
});
const mod = (id: string, ids: string[]) => ({
  id,
  title: `Module ${id}`,
  contentCounts: {},
  progress: { completed: 0, total: ids.length, percentage: 0 },
  contents: ids.map(item),
});
const course: CourseSummary = {
  courseTitle: "Demo",
  milestones: [
    {
      id: "m1",
      title: "Basics",
      modules: [mod("a", ["a1", "a2"]), mod("b", ["b1"])],
    },
    { id: "m2", title: "Advanced", modules: [mod("c", ["c1", "c2"])] },
  ],
};

describe("summarizeUserCourse", () => {
  it("nothing completed → 0%, no position, no topics", () => {
    expect(summarizeUserCourse(course, new Set())).toEqual({
      done: 0,
      total: 5,
      percent: 0,
      furthest: null,
      completedTopics: [],
      startedTopics: [],
    });
  });

  it("percent = completed items / all items", () => {
    expect(summarizeUserCourse(course, new Set(["a1", "b1"])).percent).toBe(40);
  });

  it("completedTopics = modules with every item done; startedTopics = partly done", () => {
    const s = summarizeUserCourse(course, new Set(["a1", "a2", "c1"]));
    expect(s.completedTopics).toEqual(["Module a"]);
    expect(s.startedTopics).toEqual(["Module c"]);
  });

  it("furthest = the last module (in course order) with any completed item, with its milestone", () => {
    const s = summarizeUserCourse(course, new Set(["a1", "c1"]));
    expect(s.furthest).toEqual({ milestone: "Advanced", module: "Module c" });
  });

  it("furthest follows course order, not completion order", () => {
    const s = summarizeUserCourse(course, new Set(["b1", "a1"]));
    expect(s.furthest).toEqual({ milestone: "Basics", module: "Module b" });
  });
});

describe("coursesWithProgress", () => {
  const registry = [
    { id: "c-one", platform: "own" as const, course },
    {
      id: "c-two",
      platform: "own" as const,
      course: { ...course, courseTitle: "Other" },
    },
  ];

  it("lists only courses the user has completed something in, with the entry and summary", () => {
    const rows = coursesWithProgress(
      registry,
      new Set(["a1"]),
      (e) => e.id === "c-one",
    );
    expect(rows).toHaveLength(1);
    expect(rows[0].entry.id).toBe("c-one");
    expect(rows[0].summary.done).toBe(1);
  });

  it("restricts to the courses the user can access", () => {
    expect(coursesWithProgress(registry, new Set(["a1"]), () => false)).toEqual(
      [],
    );
  });
});

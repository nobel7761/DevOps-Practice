import { Progress } from "@/components/shared/shadcn";
import type { UserCourseRow } from "@/lib/data/courses/user-course-progress";
import TopicList from "./TopicList";

/** One course: percent, how far they got, and the topics they finished. */
export default function CourseProgressCard({ row }: { row: UserCourseRow }) {
  const { entry, summary } = row;
  return (
    <section className="min-w-0 space-y-2 rounded-xl border border-border p-4">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-semibold">{entry.course.courseTitle}</h3>
        <span className="text-sm font-semibold">{summary.percent}%</span>
      </div>
      <Progress value={summary.percent} className="h-1.5" />
      <p className="text-xs text-muted-foreground">
        {summary.done}/{summary.total} lessons
        {summary.furthest &&
          ` · reached ${summary.furthest.milestone} › ${summary.furthest.module}`}
      </p>
      <TopicList title="Completed topics" topics={summary.completedTopics} />
      <TopicList title="In progress" topics={summary.startedTopics} muted />
    </section>
  );
}

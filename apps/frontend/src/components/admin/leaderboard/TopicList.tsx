import { Badge } from "@/components/shared/shadcn";

export default function TopicList({
  title,
  topics,
  muted,
}: {
  title: string;
  topics: string[];
  muted?: boolean;
}) {
  if (!topics.length) return null;
  return (
    <div className="space-y-1">
      <p className="text-xs font-medium text-muted-foreground">
        {title} ({topics.length})
      </p>
      <div className="flex max-h-28 flex-wrap gap-1.5 overflow-y-auto">
        {topics.map((t) => (
          <Badge
            key={t}
            variant={muted ? "outline" : "secondary"}
            className="h-auto max-w-full text-left whitespace-normal"
          >
            {t}
          </Badge>
        ))}
      </div>
    </div>
  );
}

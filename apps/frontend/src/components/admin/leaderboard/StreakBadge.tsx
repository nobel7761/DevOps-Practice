import { Flame } from "lucide-react";

/** 🔥 current streak, with the personal best underneath. */
export default function StreakBadge({
  current,
  longest,
}: {
  current: number;
  longest: number;
}) {
  return (
    <div className="flex items-center gap-1.5">
      <Flame
        className={`size-4 ${current > 0 ? "text-orange-500" : "text-muted-foreground"}`}
      />
      <span className="font-semibold">{current}</span>
      <span className="text-xs text-muted-foreground">best {longest}</span>
    </div>
  );
}

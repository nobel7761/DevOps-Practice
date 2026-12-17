const MEDAL = ["🥇", "🥈", "🥉"];

export default function RankBadge({ rank }: { rank: number }) {
  return (
    <span className="inline-flex size-8 items-center justify-center rounded-full bg-muted text-sm font-semibold">
      {MEDAL[rank - 1] ?? rank}
    </span>
  );
}

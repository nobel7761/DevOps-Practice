import { Lightbulb } from "lucide-react";
import Markdown from "@/components/shared/Markdown";
import type { RunGuideEnv } from "./run-guide-data";

function RunGuideStep({ index, text }: { index: number; text: string }) {
  return (
    <li className="flex gap-3">
      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
        {index + 1}
      </span>
      <div className="min-w-0 flex-1 text-sm [&_p]:mb-0">
        <Markdown>{text}</Markdown>
      </div>
    </li>
  );
}

function RunGuideTip({ text }: { text: string }) {
  return (
    <div className="mt-4 flex gap-2 rounded-lg border border-amber-300/60 bg-amber-50 p-3 text-sm dark:border-amber-700/60 dark:bg-amber-950/30 [&_p]:mb-0">
      <Lightbulb className="mt-0.5 size-4 shrink-0 text-amber-600" />
      <div className="min-w-0 flex-1">
        <Markdown>{text}</Markdown>
      </div>
    </div>
  );
}

export default function RunGuideSteps({ env }: { env: RunGuideEnv }) {
  return (
    <div>
      <ol className="space-y-3">
        {env.steps.map((step, i) => (
          <RunGuideStep key={i} index={i} text={step} />
        ))}
      </ol>
      {env.tip && <RunGuideTip text={env.tip} />}
    </div>
  );
}

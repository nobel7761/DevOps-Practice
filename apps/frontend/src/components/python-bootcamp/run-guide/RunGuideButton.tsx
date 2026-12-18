"use client";

import { Play } from "lucide-react";
import CopyButton from "@/components/shared/CopyButton";
import CustomButton from "@/components/shared/CustomButton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/shared/shadcn";
import { runGuideEnvs, type RunGuideKind } from "./run-guide-data";
import RunGuideTabs from "./RunGuideTabs";

const TITLES: Record<RunGuideKind, { title: string; description: string }> = {
  python: {
    title: "এই code কীভাবে চালাবো?",
    description:
      "যেখানে চালাতে চাও সেই tab বেছে নাও, তারপর ধাপগুলো একটা একটা করে মেনে চলো।",
  },
  shell: {
    title: "এই command কীভাবে চালাবো?",
    description:
      "এগুলো terminal-এর command। VS Code বা JupyterLab-এর terminal-এ চালাও।",
  },
};

function RunGuideTrigger() {
  return (
    <DialogTrigger asChild>
      <CustomButton
        variant="ghost"
        title="কীভাবে চালাবো? (step by step)"
        className="gap-1 rounded px-1.5 py-0.5 font-mono text-xs text-emerald-400 hover:bg-white/10"
      >
        <Play className="size-3.5" />
        কীভাবে চালাবো?
      </CustomButton>
    </DialogTrigger>
  );
}

export default function RunGuideButton({
  kind,
  code,
}: {
  kind: RunGuideKind;
  code: string;
}) {
  const { title, description } = TITLES[kind];
  return (
    <Dialog>
      <RunGuideTrigger />
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <div>
          <CopyButton text={code.replace(/\n$/, "")} label="Copy code" />
        </div>
        <RunGuideTabs envs={runGuideEnvs(kind)} />
      </DialogContent>
    </Dialog>
  );
}

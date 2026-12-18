"use client";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/shared/shadcn";
import type { RunGuideEnv } from "./run-guide-data";
import RunGuideSteps from "./RunGuideSteps";

export default function RunGuideTabs({ envs }: { envs: RunGuideEnv[] }) {
  return (
    <Tabs defaultValue={envs[0].id}>
      <TabsList className="h-auto w-full flex-wrap">
        {envs.map((env) => (
          <TabsTrigger key={env.id} value={env.id}>
            {env.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {envs.map((env) => (
        <TabsContent key={env.id} value={env.id} className="pt-3">
          <RunGuideSteps env={env} />
        </TabsContent>
      ))}
    </Tabs>
  );
}

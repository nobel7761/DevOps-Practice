"use client";

import type { ReactNode } from "react";
import {
  CodeBlockActionsProvider,
  type CodeBlockInfo,
} from "@/components/shared/CodeBlockActions";
import { runGuideKind } from "./run-guide-data";
import RunGuideButton from "./RunGuideButton";

function renderRunGuide({ language, code }: CodeBlockInfo) {
  const kind = runGuideKind(language);
  return kind ? <RunGuideButton kind={kind} code={code} /> : null;
}

/** Adds the "▶ কীভাবে চালাবো?" step-by-step guide to python/bash code blocks. */
export default function PythonRunGuideProvider({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <CodeBlockActionsProvider render={renderRunGuide}>
      {children}
    </CodeBlockActionsProvider>
  );
}

"use client";

import type { ReactNode } from "react";
import PythonRunGuideProvider from "@/components/python-bootcamp/run-guide/PythonRunGuideProvider";

/** Python Bootcamp lessons get a run guide on their code blocks; others don't. */
export default function LessonCodeActions({
  contentId,
  children,
}: {
  contentId: string;
  children: ReactNode;
}) {
  if (!contentId.startsWith("py-js-")) return <>{children}</>;
  return <PythonRunGuideProvider>{children}</PythonRunGuideProvider>;
}

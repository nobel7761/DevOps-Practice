import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import type { HermesLesson } from "@/lib/data/hermes/lesson.types";
import { validateHermesLesson } from "@/lib/data/hermes/validate-lesson";

// Python Bootcamp lessons reuse the Hermes lesson shape; their source is an
// official docs page (Python, uv, Pydantic, Gradio, httpx, pandas, SDKs).
const DIR = path.join(__dirname, "lessons");
const SOURCE_URL =
  /^https:\/\/(docs\.python\.org|docs\.astral\.sh|docs\.pydantic\.dev|www\.gradio\.app|www\.python-httpx\.org|pandas\.pydata\.org|platform\.openai\.com|docs\.anthropic\.com|docs\.claude\.com)\//;

const files = fs.existsSync(DIR)
  ? fs.readdirSync(DIR).filter((f) => f.endsWith(".json"))
  : [];

describe("Python Bootcamp lessons", () => {
  it.each(files)("%s is a valid lesson", (file) => {
    const lesson = JSON.parse(
      fs.readFileSync(path.join(DIR, file), "utf-8"),
    ) as HermesLesson;
    expect(
      validateHermesLesson(lesson, file.replace(/\.json$/, ""), SOURCE_URL),
    ).toEqual([]);
    expect(lesson.contentId.startsWith("py-js-")).toBe(true);
  });
});

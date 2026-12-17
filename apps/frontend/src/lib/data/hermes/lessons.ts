import fs from "node:fs";
import path from "node:path";
import type { HermesLesson } from "./lesson.types";

const LESSON_DIR = path.join(process.cwd(), "src/lib/data/hermes/docs");
// The Python Bootcamp course reuses the same lesson shape and screen.
const PYTHON_LESSON_DIR = path.join(
  process.cwd(),
  "src/lib/data/python-bootcamp/lessons",
);

function lessonDirFor(contentId: string): string {
  return contentId.startsWith("py-js-") ? PYTHON_LESSON_DIR : LESSON_DIR;
}

export function getHermesLesson(contentId: string): HermesLesson | null {
  const dir = lessonDirFor(contentId);
  const filePath = path.join(dir, `${contentId}.json`);
  if (!filePath.startsWith(dir) || !fs.existsSync(filePath)) {
    return null;
  }
  return JSON.parse(fs.readFileSync(filePath, "utf-8")) as HermesLesson;
}

/** Content ids that already have a written lesson. */
export function listWrittenHermesLessonIds(): string[] {
  if (!fs.existsSync(LESSON_DIR)) return [];
  return fs
    .readdirSync(LESSON_DIR)
    .filter((name) => name.endsWith(".json"))
    .map((name) => name.replace(/\.json$/, ""));
}

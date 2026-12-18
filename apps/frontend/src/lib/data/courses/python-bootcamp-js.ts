// "Python Bootcamp for JavaScript Developers" — our own Bangla course that
// teaches Python to an experienced JS/TS developer, side by side with
// TypeScript, up to the level an AI Engineer needs.
//
// Lessons reuse the Hermes lesson system: bodies live in
// lib/data/python-bootcamp/lessons/<contentId>.json and render via the
// /module/doc/[contentId] route; quiz banks live in the backend's
// hermes-quiz/data folder. A lesson without a JSON file shows "coming soon".

import type {
  CourseContentItem,
  CourseModule,
  CourseSummary,
} from "@/lib/data/course-modules";

export const PYTHON_BOOTCAMP_COURSE_ID = "python-bootcamp-js";

interface BootcampLesson {
  /** Short slug; the content id is `py-js-<slug>`. */
  slug: string;
  title: string;
}

interface BootcampModule {
  slug: string;
  title: string;
  lessons: BootcampLesson[];
}

interface BootcampWeek {
  slug: string;
  title: string;
  modules: BootcampModule[];
}

const weeks: BootcampWeek[] = [
  {
    slug: "week-1",
    title: "Week 1 — Python-এর ভিত্তি",
    modules: [
      {
        slug: "start",
        title: "০. শুরু করি",
        lessons: [
          {
            slug: "laptop-setup",
            title: "Starter: Laptop setup — VS Code + Jupyter (Windows ও Mac)",
          },
          {
            slug: "why-python",
            title: "Python কেন AI Engineer-এর ভাষা? JS vs Python mindset",
          },
          { slug: "setup-uv", title: "Setup: uv, project, Jupyter" },
        ],
      },
      {
        slug: "syntax",
        title: "১. Syntax (TypeScript-এর পাশাপাশি)",
        lessons: [
          { slug: "variables-types", title: "Variable ও Type" },
          { slug: "strings-fstrings", title: "String ও f-string" },
          {
            slug: "truthiness-operators",
            title: "Truthiness, None ও Operator",
          },
          { slug: "conditionals-match", title: "if / elif / else ও match" },
          {
            slug: "loops",
            title: "Loop: for, while, range, enumerate, zip",
          },
          {
            slug: "functions",
            title: "Function: default, *args, **kwargs, lambda",
          },
        ],
      },
      {
        slug: "data-structures",
        title: "২. Data Structure",
        lessons: [
          { slug: "lists-slicing", title: "List ও Slicing" },
          { slug: "dicts", title: "Dict (JS object-এর ভাই)" },
          { slug: "tuples-sets", title: "Tuple ও Set" },
          {
            slug: "comprehensions-unpacking",
            title: "Comprehension ও Unpacking",
          },
        ],
      },
      {
        slug: "week-1-practice",
        title: "✅ Week 1 Practice ও Mini Project",
        lessons: [
          { slug: "week1-practice", title: "২০টা মিশ্র Practice Problem" },
          {
            slug: "week1-mini-project",
            title: "Mini Project: CLI Expense Tracker",
          },
        ],
      },
    ],
  },
  {
    slug: "week-2",
    title: "Week 2 — Professional Python",
    modules: [
      {
        slug: "packages",
        title: "৩. Package ও Project",
        lessons: [
          { slug: "imports-modules", title: "import ও module" },
          { slug: "uv-dependencies", title: "uv add, venv ও dependency" },
          { slug: "env-dotenv", title: ".env ও python-dotenv" },
        ],
      },
      {
        slug: "oop-types",
        title: "৪. OOP ও Type",
        lessons: [
          { slug: "classes", title: "Class ও Object" },
          { slug: "dataclasses", title: "Dataclass" },
          { slug: "type-hints", title: "Type Hints" },
          { slug: "pydantic", title: "Pydantic (Python-এর Zod)" },
        ],
      },
      {
        slug: "errors-files",
        title: "৫. Error ও File",
        lessons: [
          { slug: "exceptions", title: "try / except / finally" },
          { slug: "files-json-pathlib", title: "with, JSON ও pathlib" },
        ],
      },
    ],
  },
  {
    slug: "week-3",
    title: "Week 3 — AI Engineer Toolkit",
    modules: [
      {
        slug: "async-http",
        title: "৬. Async ও HTTP",
        lessons: [
          { slug: "asyncio", title: "async / await ও asyncio" },
          { slug: "httpx", title: "httpx দিয়ে API call" },
        ],
      },
      {
        slug: "ai-toolkit",
        title: "৭. AI Engineer Toolkit",
        lessons: [
          { slug: "pandas-basics", title: "pandas-এর basics" },
          { slug: "llm-sdks", title: "OpenAI ও Anthropic SDK" },
          { slug: "gradio", title: "Gradio দিয়ে UI" },
        ],
      },
      {
        slug: "capstone",
        title: "৮. Capstone",
        lessons: [
          { slug: "capstone-cli-chatbot", title: "CLI Chatbot" },
          { slug: "capstone-gradio-chat", title: "Gradio Chat App" },
        ],
      },
    ],
  },
];

/** Stable content id for a lesson, e.g. "py-js-loops". */
export function pythonBootcampContentId(slug: string): string {
  return `py-js-${slug}`;
}

function toItem(lesson: BootcampLesson): CourseContentItem {
  return {
    type: "doc_lesson",
    title: lesson.title,
    completed: false,
    contentId: pythonBootcampContentId(lesson.slug),
  };
}

function toModule(mod: BootcampModule): CourseModule {
  const contents = mod.lessons.map(toItem);
  return {
    id: `${PYTHON_BOOTCAMP_COURSE_ID}-${mod.slug}`,
    title: mod.title,
    contentCounts: { doc_lesson: contents.length },
    progress: { completed: 0, total: contents.length, percentage: 0 },
    contents,
  };
}

export const pythonBootcampCourse: CourseSummary = {
  courseTitle: "Python Bootcamp for JavaScript Developers",
  courseId: PYTHON_BOOTCAMP_COURSE_ID,
  milestones: weeks.map((week) => ({
    id: `${PYTHON_BOOTCAMP_COURSE_ID}-${week.slug}`,
    title: week.title,
    modules: week.modules.map(toModule),
  })),
};

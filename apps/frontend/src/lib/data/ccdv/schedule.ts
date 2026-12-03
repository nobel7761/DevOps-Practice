// Single source of truth for the CCDV-F study schedule: which chapter is studied on
// which day, and which topics that day must cover. Topics are what the learner ticks
// off (via the four trackable parts of each chapter), so keep them concrete.

import type { ChapterPart, DomainId } from "./types";

export interface ChapterMeta {
  id: string;
  day: number;
  title: string;
  /** Blueprint domains this chapter prepares for (empty for the certification intro). */
  domains: DomainId[];
  /** Official prerequisite courses / main-path modules this chapter replaces. */
  covers: string[];
  topics: string[];
}

export const CHAPTERS: ChapterMeta[] = [
  {
    id: "ch00",
    day: 1,
    title: "Certification পরিচিতি: v1.1 exam কী, কেন, কীভাবে",
    domains: [],
    covers: ["Exam Guide v1.1 (Dec 7, 2026)"],
    topics: [
      "CCDV-F কী এবং কাদের জন্য",
      "v1.1 format: 70 item (60 scored + 10 unscored), 120 মিনিট, scenario-based",
      "Scoring: scaled 720, criterion-referenced, domain-wise report",
      "Registration, reschedule (OnVUE 1 ঘণ্টা / test center 48 ঘণ্টা), retake, renewal",
      "Blueprint v1.1: 8 domain, 24 skill ও weight (v1.0 থেকে কী বদলাল)",
      "Official sample item-এর ধরন ও exam কৌশল",
    ],
  },
  {
    id: "ch01",
    day: 1,
    title: "Generation mechanics: token, context window, sampling",
    domains: [5],
    covers: ["Skill 5.1 Generation Mechanics and Model Options"],
    topics: [
      "Token ও tokenization, token counting",
      "Context window একটা fixed budget, overflow ও context rot",
      "Next-token generation ও sampling",
      "Non-determinism, temperature ও sampling parameter-এর বর্তমান নিয়ম",
      "Hallucination ও grounding-এর প্রাথমিক ধারণা",
      "Zero-shot, single-shot, multi-shot",
    ],
  },
  {
    id: "ch02",
    day: 2,
    title: "Model option, tier selection ও cost optimization",
    domains: [5],
    covers: [
      "Skill 5.1 Generation Mechanics and Model Options",
      "Skill 5.2 Model Tier Selection and Release Planning",
      "Skill 5.3 Cost Diagnosis and Optimization",
    ],
    topics: [
      "Adaptive thinking, effort level ও fast mode",
      "Opus vs Sonnet vs Haiku: quality, latency, cost ও binding constraint",
      "Release planning: version pinning ও regression eval",
      "Usage data পড়ে dominant cost driver খোঁজা",
      "Prompt caching: single, layered, rolling breakpoint ও checkpoint placement",
      "Batch processing, token budget ও saving হিসাব করা",
    ],
  },
  {
    id: "ch03",
    day: 3,
    title: "Messages API mechanics",
    domains: [2],
    covers: ["Skill 2.1 Messages API Mechanics"],
    topics: [
      "Message structure, role, content block ও multi-turn",
      "System prompt, parameter ও stop reason",
      "Tool use-এর request/response আকার",
      "Streaming event-এর পুরো ক্রম",
      "Vision, PDF, thinking block ও structured output request-এ",
      "Prompt caching request-এ, realtime vs Batch API",
    ],
  },
  {
    id: "ch04",
    day: 4,
    title: "Integration resilience ও application boundary",
    domains: [2],
    covers: [
      "Skill 2.4 Integration Resilience",
      "Skill 2.2 Application Boundary and Surface Behavior",
    ],
    topics: [
      "Error class: rate limit, overloaded, invalid request, timeout",
      "Retry, backoff, retry-after ও fallback কখন",
      "Streaming-এর terminal event ও মাঝপথে ভাঙা stream",
      "Files API দিয়ে multi-format ingestion-এর ভুল",
      "Surface ভেদে instruction interpretation (API, Claude Code, Desktop, claude.ai)",
      "Content boundary, schema ও session সিদ্ধান্ত",
    ],
  },
  {
    id: "ch05",
    day: 5,
    title: "Configuration ও SDLC integration",
    domains: [2],
    covers: ["Skill 2.3 Configuration and SDLC Integration"],
    topics: [
      "CLAUDE.md file ও তাদের precedence",
      "settings.json scope ও precedence",
      "Model version pinning, alias ও prompt versioning",
      "Plugin dependency",
      "CI integration (GitHub Actions, headless run)",
      "একটা config বদল কোন environment-এ কী প্রভাব ফেলে",
    ],
  },
  {
    id: "ch06",
    day: 6,
    title: "Prompt revision, structured output ও defensive parsing",
    domains: [6],
    covers: [
      "Skill 6.2 Prompt Revision",
      "Skill 6.3 Structured Output and Defensive Parsing",
    ],
    topics: [
      "Regression eval যে gap দেখায় তা থেকে prompt revise করা",
      "Instruction clarity, system vs user placement",
      "Zero/single/multi-shot example ও XML tag",
      "Output constraint ও input sanitization",
      "Structured outputs ও strict schema validation",
      "Response validation ও free-text fallback-এর defensive parsing",
    ],
  },
  {
    id: "ch07",
    day: 7,
    title: "Long-running context management ও grounding",
    domains: [6],
    covers: [
      "Skill 6.1 Context Management for Long-Running Sessions",
      "Skill 6.4 Grounding and Source Citation",
    ],
    topics: [
      "Context bloat ও drift চেনা",
      "Compaction, tool-output pruning, context editing",
      "Subagent isolation ও নতুন session শুরুর মাপকাঠি",
      "Supplied document-এ grounding ও citation",
      "উত্তর না থাকলে 'not found' ফেরত",
      "পুরো document context-এ vs retrieval (corpus size, cost, freshness)",
    ],
  },
  {
    id: "ch08",
    day: 8,
    title: "Tool design ও response shaping",
    domains: [8],
    covers: ["Skill 8.1 Tool Design and Response Shaping"],
    topics: [
      "Function schema ও input_schema",
      "যে description সঠিক tool call চালায়",
      "Response shaping: ছোট, কাজের result",
      "Tool error handling ও structured error",
      "Execution side: client vs server tool, tool_choice, parallel call",
      "Approval pattern ও tool-set assemble করা",
    ],
  },
  {
    id: "ch09",
    day: 9,
    title: "MCP server development ও integration",
    domains: [8],
    covers: ["Skill 8.2 MCP Server Development and Integration"],
    topics: [
      "MCP কী: host, client, server",
      "Primitive: tools, resources, prompts",
      "Python-এ MCP server বানানো ও Inspector দিয়ে test",
      "Transport: stdio vs Streamable HTTP",
      "Authentication ও remote server",
      "Claude Code, API (MCP connector) ও app-এ integrate করা",
    ],
  },
  {
    id: "ch10",
    day: 10,
    title: "Claude Code: operation, customization ও capability selection",
    domains: [3, 8],
    covers: [
      "Skill 3.1 Claude Code Operation",
      "Skill 3.2 Claude Code Customization and Extension",
      "Skill 8.3 Capability Mechanism Selection",
    ],
    topics: [
      "Surface (CLI, desktop, IDE, web, mobile) ও session management",
      "CLAUDE.md hierarchy, settings.json, permission mode",
      "Headless, streaming mode ও built-in command",
      "Skill, plugin, Rules file, hook, subagent, slash command: কোনটা কখন",
      "Extension লেখা ও plugin হিসেবে distribute করা",
      "Built-in tool vs custom tool vs Skill vs MCP",
    ],
  },
  {
    id: "ch11",
    day: 11,
    title: "Agent architecture, runtime selection ও pattern diagnosis",
    domains: [1],
    covers: [
      "Skill 1.1 Architecture and Runtime Selection",
      "Skill 1.3 Agent Pattern Diagnosis",
    ],
    topics: [
      "Workflow vs agent: requirement, error tolerance, audit",
      "Workflow pattern: chaining, routing, parallelization, evaluator-optimizer",
      "Orchestrator ও subagent decomposition",
      "Self-hosted harness vs managed sandboxed runtime (Managed Agents)",
      "Trace পড়ে missing pattern খোঁজা",
      "Loop termination, subagent isolation, memory, context pattern",
    ],
  },
  {
    id: "ch12",
    day: 12,
    title: "Agent SDK construction ও hooks",
    domains: [1, 7],
    covers: [
      "Skill 1.2 Agent SDK Construction and Hooks",
      "Skill 7.2 Deterministic Guardrails and Least Privilege",
    ],
    topics: [
      "Claude Agent SDK: agent definition ও option",
      "Custom agent loop ও harness",
      "Subagent definition ও tool permission",
      "Hook event ও hook config",
      "Required action deterministic করা",
      "Agent state, session ও memory",
    ],
  },
  {
    id: "ch13",
    day: 13,
    title: "Evaluation design",
    domains: [4],
    covers: ["Skill 4.1 Evaluation Design"],
    topics: [
      "Quality goal থেকে eval বানানো",
      "Golden set ও regression test",
      "Code-based grader, behavioral check",
      "LLM-as-judge ও human label দিয়ে calibration",
      "Defensible metric বাছা",
      "Release-এর আগে eval চালানো",
    ],
  },
  {
    id: "ch14",
    day: 14,
    title: "Failure-mode diagnosis ও debugging",
    domains: [4],
    covers: ["Skill 4.2 Failure-Mode Diagnosis"],
    topics: [
      "Failure mode: hallucination, refusal, under-acting",
      "Context loss, format drift, inconsistent output",
      "Trace ও reproduction পড়া",
      "Integration layer নাকি model output: আলাদা করা",
      "Symptom নয়, cause ঠিক করা",
      "Debug করার ধাপে ধাপে পদ্ধতি",
    ],
  },
  {
    id: "ch15",
    day: 15,
    title: "Security ও safety",
    domains: [7],
    covers: [
      "Skill 7.1 Prompt Injection and Jailbreak Defense",
      "Skill 7.2 Deterministic Guardrails and Least Privilege",
      "Skill 7.3 API Key and Credential Handling",
    ],
    topics: [
      "Prompt injection (direct ও indirect) ও jailbreak",
      "Untrusted content, data leakage ও layered mitigation",
      "Guardrail layering ও least privilege",
      "Hook দিয়ে destructive action আটকানো",
      "API key: server-side proxy, workspace key vs admin key",
      "Environment separation, rotation ও access monitoring",
    ],
  },
];

export const STUDY_DAYS = 25;
export const LEARNING_DAYS = 15;
export const MOCK_EXAM_START_DAY = 16;

export const PART_LABELS: Record<ChapterPart, string> = {
  lesson: "গল্প + Simulator",
  lab: "Hands-on Lab",
  cards: "Notes ও Flashcards",
  mcq: "Practice MCQ",
};

export const CHAPTER_PARTS: ChapterPart[] = ["lesson", "lab", "cards", "mcq"];

export function getChapter(id: string): ChapterMeta | undefined {
  return CHAPTERS.find((chapter) => chapter.id === id);
}

/** Human label for a chapter id: "Day 3 · Claude API mechanics" (what the sidebar shows), never the bare "ch03". */
export function chapterLabel(chapterId: string): string {
  const chapter = getChapter(chapterId);
  return chapter ? `Day ${chapter.day} · ${chapter.title}` : chapterId;
}

export function chaptersOnDay(day: number): ChapterMeta[] {
  return CHAPTERS.filter((chapter) => chapter.day === day);
}

/** contentId for one trackable part of a chapter, e.g. "ccdv-ch03-lab". */
export function lessonContentId(chapterId: string, part: ChapterPart): string {
  return `ccdv-${chapterId}-${part}`;
}

export function examContentId(number: number): string {
  return `ccdv-exam-${String(number).padStart(2, "0")}`;
}

export const ANALYTICS_CONTENT_ID = "ccdv-analytics";

export function parseLessonContentId(
  contentId: string,
): { chapterId: string; part: ChapterPart } | null {
  const match = /^ccdv-(ch\d{2})-(lesson|lab|cards|mcq)$/.exec(contentId);
  if (!match) return null;
  return { chapterId: match[1], part: match[2] as ChapterPart };
}

export function parseExamContentId(contentId: string): number | null {
  const match = /^ccdv-exam-(\d{2})$/.exec(contentId);
  return match ? Number(match[1]) : null;
}

/**
 * Flashcards with "type your answer + Validate (AI)". Switched off for now: the cards still flip,
 * show remembered marks and save to the DB. Set to true to bring the typing + AI grading back.
 */
export const FLASHCARD_TYPED_ANSWERS = false;

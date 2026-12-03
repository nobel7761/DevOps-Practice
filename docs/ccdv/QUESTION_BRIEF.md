# CCDV-F mock-exam question brief v1.1 (for question-writing agents)

You write a POOL of realistic exam questions for one slice of the **v1.1 blueprint** (exam guide effective 2026-12-07). A script later deals
all pools into 10 mock exams of **70 questions / 120 minutes** (same as the real exam), so each question must stand alone.
**Questions and explanations are in English** (the real exam is English).

The learner's goal: the mocks should be at least as hard as the real exam, so the real exam feels easy. Reports from candidates: v1.1-style
items are **long scenarios with nearly identical options** — you must read carefully. Write that way.

## Read first

1. `docs/ccdv/FACTS.md` (v1.1 blueprint, the 24 skills and their official descriptions) and `docs/ccdv/exam-guide.txt`
   (official v1.1 text; Section 7 has 3 sample items — copy their style and depth, never their content).
2. The old v1.0 pool files in `apps/frontend/src/lib/data/ccdv/question-pools/` (d1-agents, d2a, d2b, d5, d6-d4, d7-d3, d8). They use v1.0 skill
   names. You MAY reuse a good old question: re-tag it to the right v1.1 skill, update facts, and usually lengthen/harden it. Drop questions on
   topics v1.1 removed (requirements gathering, systems life cycle theory, async/refactoring/version-control theory, websockets, named
   third-party frameworks).
3. Official docs for accuracy (platform.claude.com/docs, code.claude.com/docs, modelcontextprotocol.io, Anthropic engineering blog). Use
   WebFetch/WebSearch to confirm any API/feature/limit claim you are not 100% sure of. Never invent parameters, flags, event names or numbers.
   If a fact is version-dependent or uncertain, do not build a question on it.

## Question style (v1.1)

- Scenario-first, 3–7 sentences, often with a short code snippet, trace excerpt, error output, config file or usage/cost numbers. Then one ask:
  "Which change most directly fixes the defect?", "What is the most likely cause?", "Which configuration…", "Which TWO changes…".
  Test diagnosis and judgment, not trivia.
- Options: 4 for single-answer; 5 allowed for select-N. All options similar in length and shape; distractors are plausible: symptom fixes,
  partial fixes, over-engineering, a change that alters model behavior, the right fix in the wrong place, the right idea with one wrong detail.
- ~20% multi-response: question ends with "Select TWO." (or "Select THREE.") and `answerIndexes` has exactly that many entries.
- No "all of the above", "none of the above", "both A and B", no option referring to another option's letter (options get reshuffled).
- Difficulty: ~25% moderate, ~50% hard, ~25% very hard (subtle one-detail differences). Vary scenario domains (support bot, document pipeline,
  coding agent, data extraction, internal tooling, healthcare/fintech compliance, retail, enterprise SaaS). No repeated scenarios.
- Cover corner cases: limits, interactions between features (caching + thinking, streaming + tool use, batch + caching, hooks + permissions…),
  version differences, error semantics.
- `explanation` (3–6 sentences): why the correct answer fixes the cause, and why each tempting distractor is wrong.
- No duplicates or near-duplicates in your pool or with other domains' typical items. Do not copy the official samples.

## Deliverable

ONE JSON file per assignment: `apps/frontend/src/lib/data/ccdv/question-pools/<poolName>.json` — an array of:

```
{ "domain": 2, "skill": "Integration Resilience", "chapterId": "ch04",
  "question": "...", "options": ["...","...","...","..."], "answerIndexes": [1], "explanation": "..." }
```

- `skill` = exact v1.1 skill name; `chapterId` from the map below. Hit the **exact count per skill** in your assignment. Count before finishing.
- Write with a Python script (`json.dump(..., ensure_ascii=False, indent=2)`, `python3 -I`); keep the script outside the repo.
- Validate your file: from `apps/frontend` run
  `source ~/.nvm/nvm.sh && nvm use 24 >/dev/null && npx vitest run src/lib/data/ccdv/ccdv.test.ts -t "<poolName>.json"`.

Skill → chapter map (v1.1):
Generation Mechanics and Model Options → ch01 (thinking/effort items → ch02); Model Tier Selection and Release Planning, Cost Diagnosis and
Optimization → ch02; Messages API Mechanics → ch03; Integration Resilience, Application Boundary and Surface Behavior → ch04; Configuration and
SDLC Integration → ch05; Prompt Revision, Structured Output and Defensive Parsing → ch06; Context Management for Long-Running Sessions, Grounding
and Source Citation → ch07; Tool Design and Response Shaping → ch08; MCP Server Development and Integration → ch09; Claude Code Operation,
Claude Code Customization and Extension, Capability Mechanism Selection → ch10; Architecture and Runtime Selection, Agent Pattern Diagnosis →
ch11; Agent SDK Construction and Hooks → ch12; Evaluation Design → ch13; Failure-Mode Diagnosis → ch14; Prompt Injection and Jailbreak Defense,
Deterministic Guardrails and Least Privilege, API Key and Credential Handling → ch15.

## Hard rules

- Only create your own pool file(s). Do not edit or delete any other repo file (the orchestrator removes the old v1.0 pools).
  Never run git add/commit/push/reset/checkout/stash.
- Final report (short): file written, counts per skill, multi-response count, topics avoided because the docs were unclear.

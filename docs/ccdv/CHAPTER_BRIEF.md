# CCDV-F chapter brief v1.1 (for chapter-writing agents)

You (re)write ONE chapter of a Bangla prep course for the **Claude Certified Developer – Foundations (CCDV-F)** exam, **Exam Guide v1.1**
(effective 2026-12-07). The existing chapter file (if any) was written for v1.0: treat it as raw material — keep what is correct and useful,
rewrite the rest. The goal: after reading only this chapter, the learner finds the mock exams easy and the real exam easier.

## Who the learner is (most important)

A developer from Bangladesh who studies 1.5 h/day. They asked to be taught **"like a class 5 child"**: start every idea from zero, assume
nothing, and explain **every technical word** the first time it appears. Dense jargon makes them lose the thread. But do NOT dumb down the
content: the chapter must still reach advanced level and every corner case the exam can test. Simple words, full depth.

For every concept, in this order:

1. **কী** — what it is, in one plain sentence, with an everyday analogy (চায়ের দোকান, রিকশা, টিফিন বক্স, স্কুলের খাতা…).
2. **কীভাবে কাজ করে** — the mechanism, step by step, with a small concrete example (real JSON / code / numbers / a trace excerpt).
3. **কেন দরকার** — what goes wrong without it.
4. **Corner case ও ফাঁদ** — edge cases, limits, "what if…", the plausible wrong answers the exam uses.
5. **পরীক্ষায় কীভাবে আসে** — one line linking it to the v1.1 skill.

Every technical term (even "JSON", "endpoint", "schema", "latency", "idempotent", "regression", "trace") gets a short Bangla meaning at first
use, e.g. `**latency** (উত্তর আসতে কত সময় লাগে)`. Add a "শব্দের মানে" glossary table near the start of the lesson for the chapter's key terms.

## Read first (in this order, do not skip)

1. `docs/ccdv/FACTS.md` — v1.1 exam facts, blueprint, the 24 skills with their official descriptions.
2. `docs/ccdv/exam-guide.txt` — the official v1.1 guide. Section 5 = your skills, Section 7 = the 3 official sample items (copy their style
   and depth; their topics — streaming terminal events, layered cache breakpoints, tool description fixes — must be taught in the matching chapters).
3. Your chapter's entry in `apps/frontend/src/lib/data/ccdv/schedule.ts` (id, title, domains, `covers` = the v1.1 skills, topics). **Cover every
   listed topic AND every phrase of the official description of every skill in `covers`.** Make a checklist from the skill text and tick it off.
4. `apps/frontend/src/lib/data/ccdv/types.ts` (`CcdvChapterContent`) and `apps/frontend/src/lib/data/hermes/lesson.types.ts` (block/diagram shapes).
5. The reference chapter `apps/frontend/src/lib/data/ccdv/chapters/ch01.json` — already rewritten in the class-5 style. Match its tone,
   glossary tables, line-by-line code explanations and simulator hints.
6. Your existing chapter file (raw material).

## Deliverable

ONE file: `apps/frontend/src/lib/data/ccdv/chapters/<chapterId>.json`:

```
{
  "lesson": { "oneLiner": "...", "blocks": [LessonBlock...], "recap": ["..."] },
  "lab": { "goal": "...", "requirements": ["..."], "steps": [{"title":"...","body":"markdown"}], "checkpoints": ["..."] },
  "notes": "markdown cheat-sheet",
  "flashcards": [{"front":"...","back":"..."}],
  "mcqs": [{"question","options","answerIndexes","explanation","domain","skill"}]
}
```

Write it with a Python script using `json.dump(obj, f, ensure_ascii=False, indent=2)` (+ trailing newline), run with `python3 -I`. Put
`# -*- coding: utf-8 -*-` as the first line (Python 3.9 tokenizer bug on long Bangla lines). Keep the script in your scratchpad/tmp, NOT in the repo.

## Accuracy rules

- Facts about Claude (API params, events, headers, error codes, features, model behaviour, Claude Code, MCP, Agent SDK, Managed Agents, pricing
  ratios) must come from **official sources you fetch now**: platform.claude.com/docs (docs.claude.com), code.claude.com/docs (Claude Code),
  modelcontextprotocol.io, Anthropic engineering blog. Use WebFetch/WebSearch. Never invent parameters, headers, flags, numbers. Docs change —
  verify anything you are not sure is still current.
- Lab code reads the model from `os.environ["CLAUDE_MODEL"]`; no hardcoded model ids. No exact $ prices; use relative statements or ratios that
  the docs state (cite them). Illustrative numbers must be labelled as illustrative.
- If something is uncertain or the docs disagree, say so honestly in a `callout` (tone `warning`).

## Content requirements

**Language:** Bangla (Bengali script) prose; technical terms, code, commands, JSON keys, event/param names stay in English.

**Running story:** ChaiCart (a Dhaka online tea shop) builds the support agent **Chai-Bot** on Claude. **Rafi** (junior dev, the learner's stand-in)
and **Nusrat Apu** (tech lead who asks the awkward production questions). Open with a short scene where a real problem appears; return to it as
concepts are introduced. Story is the thread, not the point.

**lesson.blocks** — depth over brevity (aim ~5,000–8,000 Bangla words across markdown blocks; ch01 is ~44k chars of markdown):

- ≥ 8 `markdown` blocks with `##`/`###` headings, tables, bullets, fenced code. One section per topic, each following কী → কীভাবে → কেন →
  corner case → পরীক্ষায়. Every code/JSON sample is followed by a line-by-line explanation table or list.
- A **"Corner case ও advanced"** treatment for each topic (limits, failure behaviour, interactions between features, version differences,
  things that look right but are wrong). This is what makes the mock exam feel easy — do not skip it.
- ≥ 2 `diagram` blocks (`architecture`, `sequence`, `steps`, `compare`; Bangla `caption`). `architecture`: nodes `{id,kind,label,x,y}`, x spacing
  ~220, y ~100–120, ≤ 5 across, labels ≤ 28 chars, edge labels ≤ 14 chars, coordinates ≥ 0; kinds: client,user,server,database,cache,queue,
  load-balancer,cdn,gateway,external. `sequence`: ≤ 4 participants, ≤ 8 messages.
- ≥ 4 `simulator` blocks (rules below).
- ≥ 4 `callout` blocks (`tip` | `warning` | `info`), at least two titled "Exam trap: …".
- A section "## v1.1 skill checklist" mapping each phrase of your skills' official text to where it is taught.
- A final markdown block "## পরীক্ষায় এটা কীভাবে আসে": the v1.1 skills covered, how many items to expect (weight × 60 scored items), typical
  question shapes (diagnose from trace/error/usage data, "which change most directly fixes…", select-N), and the 5 traps to remember.
- `recap`: 5–7 one-sentence takeaways. `oneLiner`: one Bangla sentence starting "এই chapter শেষে ...".

## Simulators — make every one meaningful

The learner said earlier simulators were hard to understand. Every simulator must:

- Be about a **concrete ChaiCart scenario** (a real request, a real trace, a real usage report), not abstract labels.
- Have a `hint` that says in plain Bangla: **what you will do**, **what to watch**, and **what each control/bucket/actor means**.
- Have per-item explanations (`note` for each flow step, `why` for each sort item, `desc` for each layer/attack) that teach WHY, in 1–3 sentences.
- Have a `takeaway` that states the exam lesson in one sentence.
- Prefer exam-style decisions: sort-game items should read like mini exam scenarios ("Chai-Bot gets 529 at peak hour → ?"), not definitions.

Data-driven simulators (only these exist; `props` are JSON, strings Bangla unless a term):

1. `flow-stepper` — `{"title","hint","actors":[{"id","label"}],"steps":[{"from","to","label","note"}],"takeaway"}`. 3–5 actors, 6–12 steps.
   Use for request/response, tool-use loop, agent loop, MCP handshake, streaming events, cache hit/miss, retries, hook firing.
2. `sort-game` — `{"title","hint","buckets":[{"id","label"}],"items":[{"text","bucket","why"}],"takeaway"}`. 2–4 buckets, 6–10 items.
   The UI is "pick every answer → Submit করো → see correct bucket + why + score".
3. `budget-meter` — `{"title","hint","capacity","capacityLabel","items":[{"id","label","tokens","min","max","step","costFactor"}],"ratePerMillion","takeaway"}`.
   3–6 items. `costFactor` only from ratios the docs state. `ratePerMillion` is illustrative — say so in `hint`.
4. `layer-toggle` — `{"title","hint","layers":[{"id","label","desc","blocks":["attackId"]}],"attacks":[{"id","label","desc"}],"takeaway"}`.
   3–5 layers, 4–6 attacks. Use for guardrails, defence layers, validation layers, eval layers.
   If a concept truly needs a simulator we do not have, do not build one — mention the idea in your final report.

**lab** (~25 min, Python 3.10+ unless the topic is Claude Code/CLI/config): `goal`, `requirements` (each explained in plain words), 4–7 `steps`,
each with a runnable code block, a line-by-line explanation and "কী দেখবে" (expected observation), and 4–6 `checkpoints` (questions with a short
hint). Code must match the official SDK docs you fetched. Claude Code / MCP / config chapters may use `claude` CLI, `.mcp.json`, `settings.json`,
`CLAUDE.md`, hook scripts.

**notes:** a markdown cheat sheet (800–1,500 words): key-term table in plain words, "when X vs Y" tables, limits/numbers from the docs, a
"Exam trap list" (≥ 8 traps), and a 10-line "শেষ মুহূর্তের revision".

**flashcards:** 18–24 cards (validator max 24). Front = question/term/scenario, back = crisp answer (≤ 2 sentences). Mix definition, "which to
choose", corner-case and trap cards.

**mcqs:** exactly 15, in Bangla like ch01 (technical terms in English), in **v1.1 style**: a realistic scenario of 3–6 sentences, often with a code
snippet, trace excerpt, error output or usage numbers, then "কোন পরিবর্তনটা সবচেয়ে সরাসরি সমস্যা ঠিক করে / সবচেয়ে সম্ভাব্য কারণ কোনটা…".
4 options (5 allowed for select-N), all plausible and similar in length/shape — distractors are symptom fixes, partial fixes, over-engineering,
or changes that alter behavior. ~4 of the 15 are multi-select: `answerIndexes` has 2 (or 3) entries and the question text contains
"Select TWO." (or "Select THREE.") in English, as the validator requires. No "all/none of the above", no "both A and B". Spread correct answer
positions. `explanation` (Bangla) says why the right one is right AND why each tempting distractor is wrong. `domain` = one of your chapter's
domains (ch00 uses 0), `skill` = the exact v1.1 skill name from FACTS.md / blueprint.ts. Cover every skill in `covers` proportionally.

## Hard rules

- Create/overwrite only your own `chapters/<chapterId>.json`. Do not edit any other repo file. Never run git add/commit/push/reset/checkout/stash.
- Validate only your file (other chapters are being rewritten in parallel and may fail meanwhile): from `apps/frontend` run
  `source ~/.nvm/nvm.sh && nvm use 24 >/dev/null && npx vitest run src/lib/data/ccdv/ccdv.test.ts -t "<chapterId>.json"` and
  `npx vitest run src/components/ccdv/ccdv.render.test.ts -t "<chapterId>"`; fix every problem in your file.
- Do not copy long verbatim passages from the docs; retell in your own words. No secrets.

## Final report (short)

File written; counts (markdown chars, simulators, callouts, flashcards); v1.1 skill-checklist coverage; official pages relied on (URLs);
anything uncertain you flagged; simulator ideas we lack.

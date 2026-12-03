# CCDV-F facts sheet (verified from the official Exam Guide v1.1, effective 2026-12-07)

Full official text: `docs/ccdv/exam-guide.txt` (v1.1). The old v1.0 guide (exams through 2026-12-06) is kept in
`docs/ccdv/exam-guide-v1.0.txt` for reference only — **the course now targets v1.1**.
Source page (public, no login): https://anthropic-partners.skilljar.com/claude-certified-developer-foundations-certification
(toggle "December 7 or later"). Other sources: Partner Academy FAQ (https://anthropic-partners.skilljar.com/page/faq-certifications),
eligibility page (…/page/certification-eligibility).

## Exam (v1.1)

- Claude Certified Developer – Foundations, exam code **CCDV-F**
- **70 items: 60 scored + 10 unscored** (unscored items are not identified — answer every item). **120 min** → ~1.7 min per item
- Item format: **scenario-based multiple-choice; each item states how many responses to select** (single or multi-select)
- Pass = scaled **720** on 100–1000. Score report: pass/fail + scaled score + % correct per domain (domain % NOT used for pass/fail).
  Criterion-referenced (standard-setting study, not curved)
- Fee **$125 USD** (price reflects any partner discount at Pearson checkout). Validity **12 months**. On-time renewal = free non-proctored
  assessment on Partner Academy. Lapsed = full retake at full fee. Big content change → Anthropic may require a full retake
- Retake waits: 14 days (after 1st fail), 30 days (2nd), 90 days (3rd). Max 4 attempts / rolling 12 months, fee per attempt. Limits are per exam
- Delivery: Pearson VUE — online proctored (OnVUE) or test center. Registration: Partner Academy → Register → Continue to Pearson
- Reschedule/cancel: **OnVUE up to 1 hour before**, **test center up to 48 hours before**; later = fee forfeited. Rescheduling keeps the price.
  Cancel = automatic refund in 7–10 business days
- ID: valid unexpired government photo ID, name must match registration exactly. You can change your name yourself **once** (locks on confirm);
  test-center name changes sync once per day (change ≥ 24 h before)
- Accommodations: request via Pearson and get approval BEFORE scheduling
- Exam day: no phone, watch, smart glasses, headphones, notes, second monitor; stay in webcam view; no talking; no copying content (NDA must be
  accepted or the session ends with no refund)
- Appeals: within 14 days, via Pearson support. Item content and the standard-setting outcome cannot be appealed
- Prerequisites: none. Intended: 1–5 yrs software engineering, 6+ months hands-on with Claude, Python/TypeScript, REST, JSON, CLI,
  Messages API, Agent SDK, Claude Managed Agents, Claude Code (CLI, desktop, IDE, web, mobile), MCP, Git/GitHub Actions/CI, restrictive enterprise IT
- Eligibility (FAQ): Claude Partner Network org, company email on partner domain, 18+

## Blueprint v1.1 (domain weights) and skills

| #   | Domain                           | v1.1 weight | (v1.0) |
| --- | -------------------------------- | ----------- | ------ |
| 1   | Agents and Workflows             | **17%**     | 14.7%  |
| 2   | Applications and Integration     | **20%**     | 33.1%  |
| 3   | Claude Code                      | **8%**      | 3.1%   |
| 4   | Eval, Testing, and Debugging     | **10%**     | 2.6%   |
| 5   | Model Selection and Optimization | **12%**     | 16.8%  |
| 6   | Prompt and Context Engineering   | **15%**     | 11.0%  |
| 7   | Security and Safety              | **8%**      | 8.1%   |
| 8   | Tools and MCP                    | **10%**     | 10.6%  |

Skills (exact names — use these strings in `skill` fields):

- **D1 Agents and Workflows**
  - Architecture and Runtime Selection — workflow vs agentic architecture against business requirements, error tolerance, audit constraints;
    orchestrator + subagent decomposition; execution environment: self-hosted harness vs managed, sandboxed agent runtime (Claude Managed Agents)
  - Agent SDK Construction and Hooks — build/correct Claude Agent SDK agent definitions, custom agent loops and harnesses, hook configs so
    required actions run deterministically rather than at the model's discretion
  - Agent Pattern Diagnosis — read a trace/description of a misbehaving agent, find the missing/misapplied pattern (tool-use loop termination,
    subagent isolation, memory, context-window management) and pick the corrective pattern
- **D2 Applications and Integration**
  - Messages API Mechanics — message structure, tool use, streaming, vision, thinking, prompt caching, structured output, stop reasons;
    realtime vs batch
  - Application Boundary and Surface Behavior — how Claude interprets instructions on different surfaces (API, Claude Code, Desktop, claude.ai,
    SDKs), what content crosses the application boundary, schema and session decisions vs stated requirements
  - Configuration and SDLC Integration — CLAUDE.md, settings.json, model version pinning, prompt versioning, plugin dependencies, CI integration;
    how a configuration change affects each environment
  - Integration Resilience — find defects in failing integration code/error output: mishandled streaming events and terminal-event semantics,
    retry/fallback that does not distinguish error classes (rate limit, overloaded, invalid request, timeout), faulty multi-format ingestion via Files API
- **D3 Claude Code**
  - Claude Code Operation — CLI, desktop, IDE, web, mobile; session management; CLAUDE.md hierarchy and precedence; settings.json; permission modes;
    headless and streaming modes; built-in commands
  - Claude Code Customization and Extension — pick the extension mechanism for a repeatable team workflow (Skill, plugin, Rules file, hook,
    subagent, slash command); author and package it for distribution
- **D4 Eval, Testing, and Debugging**
  - Evaluation Design — eval that measures a stated quality goal: LLM-as-judge calibrated against human-labeled data, golden sets, regression tests,
    behavioral checks, defensible metrics
  - Failure-Mode Diagnosis — from a trace/repro identify hallucination, refusal, under-acting, context loss, format drift, inconsistent output;
    isolate integration layer vs model output; recovery that fixes the cause, not the symptom
- **D5 Model Selection and Optimization**
  - Generation Mechanics and Model Options — tokens, context windows, sampling and non-determinism, adaptive thinking, effort levels:
    predict, explain, control observed behavior
  - Model Tier Selection and Release Planning — tier vs quality/latency/cost and binding constraints; justify; plan for behavior change across
    model releases with regression evals
  - Cost Diagnosis and Optimization — read usage/cost data, find the dominant driver, pick the fix (prompt caching: single, layered and rolling
    breakpoints, checkpoint placement; batch; token budgets) and quantify the impact
- **D6 Prompt and Context Engineering**
  - Context Management for Long-Running Sessions — bloat/drift → compaction, tool-output pruning, subagent isolation, criteria for a fresh session
  - Prompt Revision — close a gap exposed by regression evals: instruction clarity, system vs user placement, zero/single/multi-shot, output
    constraints, input sanitization; keep it closed
  - Structured Output and Defensive Parsing — structured outputs with strict schema validation, response validation, defensive parsing of free-text fallbacks
  - Grounding and Source Citation — answer only from supplied docs, cite sources, return "not found"; full docs in context vs retrieval by corpus
    size, cost, freshness
- **D7 Security and Safety**
  - Prompt Injection and Jailbreak Defense — exposure of an agent processing untrusted content; layered mitigations preventing data leakage and
    unintended actions without breaking function
  - Deterministic Guardrails and Least Privilege — guardrail layering, least privilege, hooks as deterministic enforcement so destructive actions
    cannot run even under adversarial instruction
  - API Key and Credential Handling — server-side proxying (never client embedding), workspace-scoped keys vs admin keys, environment separation,
    rotation, access monitoring
- **D8 Tools and MCP**
  - Tool Design and Response Shaping — function schema, description that drives correct invocation, minimal actionable response, error handling,
    execution side (client vs server), approval pattern, tool-set assembly for performance
  - MCP Server Development and Integration — resources, tools, prompts; transport (stdio or HTTP); authentication; deploy and integrate
  - Capability Mechanism Selection — built-in tools vs custom tools vs Skills vs MCP servers: where the capability lives, who maintains it,
    how Claude discovers and invokes it

Sample item style (Section 7 of the guide): realistic scenario with code/trace/usage detail → "Which change most directly fixes / produces the
largest reduction / most reliably corrects…" — 4 options that are all plausible, one fixes the **cause**; distractors are partial fixes,
symptom fixes, over-engineering, or changes that alter behavior.

## Mock-exam question distribution (our course)

Per 70-item mock: D1 12, D2 14, D3 6, D4 7, D5 8, D6 10, D7 6, D8 7.
Across 10 mocks (700): D1 120, D2 140, D3 60, D4 70, D5 80, D6 100, D7 60, D8 70. Per-skill targets: `apps/frontend/src/lib/data/ccdv/blueprint.ts`.

## Study schedule

Days 1–15 = chapters ch00–ch15 (ch00 + ch01 share Day 1), then Mock Exam 1–10. Source of truth: `apps/frontend/src/lib/data/ccdv/schedule.ts`.

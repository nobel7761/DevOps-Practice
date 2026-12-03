// Official exam facts (Exam Guide v1.1, effective 2026-12-07) — see docs/ccdv/FACTS.md.

import type { DomainId } from "./types";

/** Items in one mock exam. The real exam has 70 items (60 scored + 10 unscored); our mocks score all 70. */
export const EXAM_ITEMS = 70;
export const EXAM_MINUTES = 120;
export const PASS_SCALED = 720;
export const SCALED_MIN = 100;
export const SCALED_MAX = 1000;
export const EXAM_COUNT = 10;

export interface DomainInfo {
  id: DomainId;
  name: string;
  weight: number;
}

export const DOMAINS: DomainInfo[] = [
  { id: 1, name: "Agents and Workflows", weight: 17 },
  { id: 2, name: "Applications and Integration", weight: 20 },
  { id: 3, name: "Claude Code", weight: 8 },
  { id: 4, name: "Eval, Testing, and Debugging", weight: 10 },
  { id: 5, name: "Model Selection and Optimization", weight: 12 },
  { id: 6, name: "Prompt and Context Engineering", weight: 15 },
  { id: 7, name: "Security and Safety", weight: 8 },
  { id: 8, name: "Tools and MCP", weight: 10 },
];

export const DOMAIN_IDS = DOMAINS.map((domain) => domain.id);

export function domainName(id: DomainId): string {
  return DOMAINS.find((domain) => domain.id === id)?.name ?? `Domain ${id}`;
}

/** Items per domain in one 70-item mock (weights × 70, rounded so the total is 70). Same for every mock. */
const EXAM_DOMAIN_COUNTS: Record<DomainId, number> = {
  1: 12,
  2: 14,
  3: 6,
  4: 7,
  5: 8,
  6: 10,
  7: 6,
  8: 7,
};

/** How many questions of each domain exam `number` (1-10) must contain. Always sums to EXAM_ITEMS. */
export function examDomainCounts(number: number): Record<DomainId, number> {
  void number;
  return { ...EXAM_DOMAIN_COUNTS };
}

/** Total questions needed per domain across all 10 exams. */
export const TOTAL_DOMAIN_COUNTS: Record<DomainId, number> = {
  1: 120,
  2: 140,
  3: 60,
  4: 70,
  5: 80,
  6: 100,
  7: 60,
  8: 70,
};

export interface SkillInfo {
  domain: DomainId;
  name: string;
  /** Questions of this skill across all 10 mock exams (sums to TOTAL_DOMAIN_COUNTS). */
  target: number;
}

export const SKILLS: SkillInfo[] = [
  { domain: 1, name: "Architecture and Runtime Selection", target: 40 },
  { domain: 1, name: "Agent SDK Construction and Hooks", target: 40 },
  { domain: 1, name: "Agent Pattern Diagnosis", target: 40 },
  { domain: 2, name: "Messages API Mechanics", target: 45 },
  { domain: 2, name: "Application Boundary and Surface Behavior", target: 30 },
  { domain: 2, name: "Configuration and SDLC Integration", target: 30 },
  { domain: 2, name: "Integration Resilience", target: 35 },
  { domain: 3, name: "Claude Code Operation", target: 30 },
  { domain: 3, name: "Claude Code Customization and Extension", target: 30 },
  { domain: 4, name: "Evaluation Design", target: 35 },
  { domain: 4, name: "Failure-Mode Diagnosis", target: 35 },
  { domain: 5, name: "Generation Mechanics and Model Options", target: 27 },
  { domain: 5, name: "Model Tier Selection and Release Planning", target: 25 },
  { domain: 5, name: "Cost Diagnosis and Optimization", target: 28 },
  {
    domain: 6,
    name: "Context Management for Long-Running Sessions",
    target: 25,
  },
  { domain: 6, name: "Prompt Revision", target: 25 },
  { domain: 6, name: "Structured Output and Defensive Parsing", target: 25 },
  { domain: 6, name: "Grounding and Source Citation", target: 25 },
  { domain: 7, name: "Prompt Injection and Jailbreak Defense", target: 22 },
  {
    domain: 7,
    name: "Deterministic Guardrails and Least Privilege",
    target: 20,
  },
  { domain: 7, name: "API Key and Credential Handling", target: 18 },
  { domain: 8, name: "Tool Design and Response Shaping", target: 25 },
  { domain: 8, name: "MCP Server Development and Integration", target: 22 },
  { domain: 8, name: "Capability Mechanism Selection", target: 23 },
];

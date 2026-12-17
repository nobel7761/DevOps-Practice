# Python Bootcamp lesson brief (for lesson-writing agents)

Course: "Python Bootcamp for JavaScript Developers"
(`apps/frontend/src/lib/data/courses/python-bootcamp-js.ts`, registry id `python-bootcamp-js`).

Reader: a senior JS/TS developer (5+ years: NestJS, Next.js, TypeScript, MongoDB)
who knows programming well but has almost never written Python. Goal: Python at
the level an AI Engineer needs (Ed Donner's LLM/agent courses come next).
Write in simple Bangla, address the reader as "তুমি", keep English technical
terms in English. Lead with a short story/analogy, then compare with TypeScript
side by side, then real Python.

## Deliverables per lesson (contentId = `py-js-<slug>`)

1. Lesson JSON: `apps/frontend/src/lib/data/python-bootcamp/lessons/<contentId>.json`
   Shape: `HermesLesson` in `apps/frontend/src/lib/data/hermes/lesson.types.ts`.
2. Quiz bank JSON: `apps/backend/src/hermes-quiz/data/<contentId>.json`
   (12 questions; this is what the Quiz tab serves).

**Reference: `py-js-variables-types` (both files). Read both fully first and match
their depth, tone and structure.** Its generator script is a good template:
`/private/tmp/claude-502/s/602983339792/scratchpad/ref_lesson.py`.
Write your own generator script (Python, `json.dump(..., ensure_ascii=False, indent=2)`)
in the scratchpad and run it with `python3 -I <script>`.

## Lesson content requirements

- `sourceUrl`: the official docs page the lesson is based on, e.g.
  `https://docs.python.org/3/tutorial/controlflow.html`,
  `https://docs.python.org/3/tutorial/datastructures.html`,
  `https://docs.python.org/3/library/stdtypes.html`, `https://docs.astral.sh/uv/`.
- `oneLiner`: one Bangla line, "এই lesson শেষে তুমি ...".
- Blocks, in roughly this order:
  1. markdown: short story / analogy + first tiny example
  2. diagram `compare`: TypeScript (before) vs Python (after), real code
  3. 2–4 markdown blocks teaching the topic, with tables and code; always show
     the TS equivalent where it helps
  4. callout `warning` "JS developer-দের সাধারণ ভুল" (real pitfalls)
  5. optional second diagram (`steps`) or callout `tip`
  6. markdown "## 🏋️ Practice: নিজে করে দেখো" — **7–8 problems**, labelled
     (সহজ) / (মাঝারি) / (চ্যালেঞ্জ), practical (data a backend/AI dev meets:
     users, orders, API responses, prompts, tokens)
  7. markdown "## ✅ সমাধান (আগে নিজে চেষ্টা করেছ তো?)" — full working
     solutions with expected output in comments
- `quiz`: 5 questions (validator needs >= 5; 3–5 options; vary answerIndex).
- `recap`: 4–5 Bangla bullet points.
- Validator rules: >= 4 blocks, >= 3 markdown blocks, >= 1 diagram block,
  no simulator blocks.

## Accuracy

Only state Python behaviour you are certain of (Python 3.12+). Every code
sample and every expected output in comments must be correct: if unsure, run
it with `python3 -I -c '...'` to check. Do not invent library APIs. Do not fetch
web pages.

For uv, use only these commands/facts: install `curl -LsSf https://astral.sh/uv/install.sh | sh`
or `brew install uv`; `uv init <name>` (creates `pyproject.toml`, `main.py`,
`.python-version`, `README.md`, `.gitignore`); `uv add <pkg>`, `uv add --dev <pkg>`,
`uv remove <pkg>`, `uv sync`, `uv run main.py`, `uv run python`,
`uv python install 3.12`, `uv python list`; `.venv/` and `uv.lock` are created on
first `uv add`/`uv run`/`uv sync`. Jupyter: `uv add --dev ipykernel` then pick the
`.venv` kernel in VS Code/Cursor, or `uv run --with jupyter jupyter lab`.
Analogy: `pyproject.toml` ≈ `package.json`, `uv.lock` ≈ `pnpm-lock.yaml`,
`.venv/` ≈ `node_modules/`, `uv add` ≈ `pnpm add`, `uv run` ≈ `pnpm exec`/`npx`.

## Quiz bank requirements (backend file)

```json
{
  "contentId": "<id>",
  "questions": [
    {
      "id": "<id>-q01",
      "difficulty": "easy|medium|hard",
      "question": "...",
      "options": ["a", "b", "c", "d"],
      "correctIndex": 0,
      "explanation": "...",
      "whyWrong": { "1": "...", "2": "...", "3": "..." }
    }
  ]
}
```

- 12 questions, exactly 4 distinct options each; `whyWrong` has a key for every
  wrong index (as strings).
- Correct answers spread over positions: no position used by more than 40%
  (with 12 questions: at most 4 per position, e.g. 3/3/3/3).
- **The correct option must never be the single longest option** — pad wrong
  options so they are as long or longer.

## Validate (must pass before you finish)

```bash
cd "/Users/Nobel/Personal/poridhi devops course/apps/frontend" && source ~/.nvm/nvm.sh && nvm use 24 >/dev/null && npx vitest run src/lib/data/python-bootcamp
cd "/Users/Nobel/Personal/poridhi devops course/apps/backend" && source ~/.nvm/nvm.sh && nvm use 24 >/dev/null && npx jest src/hermes-quiz/python-bootcamp-quiz-data
```

Fix every failure for your files. Do not touch other files. Do not run git.

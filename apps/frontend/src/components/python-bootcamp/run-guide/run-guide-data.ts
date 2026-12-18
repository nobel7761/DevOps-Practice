// Step-by-step "how do I run this?" guides shown behind the ▶ icon on every
// python / bash code block in the Python Bootcamp. Steps are markdown.
// They assume the course workspace from the starter lesson
// (py-js-laptop-setup): a `python-bootcamp` uv project with `.venv`,
// `ipykernel` and `jupyterlab`, plus `playground.ipynb`.

export type RunGuideKind = "python" | "shell";

export interface RunGuideEnv {
  id: string;
  label: string;
  steps: string[];
  tip?: string;
}

const PYTHON_ENVS: RunGuideEnv[] = [
  {
    id: "vscode-file",
    label: "VS Code: .py file",
    steps: [
      "VS Code-এ **`python-bootcamp`** folder খোলা আছে কিনা দেখো। না থাকলে **File → Open Folder** দিয়ে খোলো।",
      "বাঁদিকের Explorer-এ **New File** icon চাপো, নাম দাও যেমন `practice.py` (`.py` লাগবেই)।",
      "এই dialog-এর **Copy code** চাপো, ফাইলে paste করো, তারপর **`Ctrl + S`** (Mac: `Cmd + S`) দিয়ে save করো।",
      "নিচের ডানদিকের status bar-এ Python version-এর পাশে **`.venv`** লেখা আছে কিনা দেখো। না থাকলে **`Ctrl + Shift + P`** → `Python: Select Interpreter` → `.venv` বেছে নাও।",
      "চালাও: editor-এর ওপরের ডানদিকের **▶ (Run Python File)** চাপো। অথবা terminal খুলে (**`` Ctrl + ` ``**) লেখো `uv run practice.py`।",
      "নিচের **Terminal** panel-এ output দেখো। code-এ `input()` থাকলে ওই terminal-এ উত্তর লিখে Enter চাপো।",
    ],
    tip: "পুরো ফাইল না, শুধু কয়েকটা লাইন চালাতে চাইলে লাইনগুলো select করে **`Shift + Enter`** চাপো। VS Code ওগুলো Python REPL-এ চালাবে।",
  },
  {
    id: "vscode-notebook",
    label: "VS Code: Notebook",
    steps: [
      "VS Code-এ `python-bootcamp` folder-এর **`playground.ipynb`** খোলো। না থাকলে **`Ctrl + Shift + P`** → `Create: New Jupyter Notebook`, তারপর `playground.ipynb` নামে save করো।",
      "ওপরের ডানদিকে kernel-এর নাম দেখো। **`.venv (Python 3.x)`** না থাকলে ওখানে চাপো → **Select Kernel → Python Environments → `.venv`**।",
      "notebook-এর নিচে বা দুই cell-এর মাঝে **`+ Code`** চাপো। একটা নতুন খালি code cell আসবে।",
      "এই dialog-এর **Copy code** চাপো আর cell-এর ভেতরে paste করো।",
      "**`Shift + Enter`** চাপো (চালিয়ে পরের cell-এ যায়)। অথবা cell-এর বাঁদিকের **▶** চাপো।",
      "output cell-এর ঠিক নিচে দেখাবে। code-এ `input()` থাকলে VS Code-এর ওপরে একটা লেখার box আসবে; উত্তর লিখে Enter চাপো।",
    ],
    tip: "আগের cell-এর variable পরের cell-এও থেকে যায়। ফল অদ্ভুত লাগলে ওপরের **Restart** চাপো, তারপর **Run All** করো। সব আবার শুরু থেকে চলবে।",
  },
  {
    id: "jupyterlab",
    label: "JupyterLab (browser)",
    steps: [
      "Terminal খোলো (Windows: **Windows Terminal / PowerShell**, Mac: **Terminal**) আর project-এ ঢোকো: `cd ~/dev/python-bootcamp`।",
      "লেখো **`uv run jupyter lab`**। browser নিজে খুলবে। না খুললে terminal-এ ছাপা `http://localhost:8888/lab?token=...` link-টা copy করে browser-এ খোলো।",
      "বাঁদিকের file browser থেকে **`playground.ipynb`** খোলো। অথবা **Launcher → Notebook → Python 3 (ipykernel)** দিয়ে নতুন notebook বানাও।",
      "ওপরের ডানদিকে kernel-এর নাম **Python 3 (ipykernel)** আছে কিনা দেখো। `uv run` দিয়ে চালিয়েছ বলে এটাই project-এর `.venv`।",
      "একটা cell-এ click করো, এই dialog-এর **Copy code** চাপো আর paste করো।",
      "**`Shift + Enter`** চাপো। output cell-এর নিচে দেখাবে।",
      "কাজ শেষে browser tab বন্ধ করো, তারপর terminal-এ **`Ctrl + C`** চেপে JupyterLab বন্ধ করো।",
    ],
    tip: "terminal window খোলা রাখো। ওটা বন্ধ করলে JupyterLab-ও বন্ধ হয়ে যায়, notebook আর code চালাতে পারবে না।",
  },
];

const SHELL_ENVS: RunGuideEnv[] = [
  {
    id: "vscode-terminal",
    label: "VS Code Terminal",
    steps: [
      "VS Code-এ **`` Ctrl + ` ``** (Mac: **`` Cmd + ` ``**) চাপো। নিচে terminal খুলবে।",
      "prompt-এর path দেখো। ঠিক folder-এ না থাকলে আগে `cd` করো, যেমন `cd ~/dev/python-bootcamp`। (নতুন project বানানোর command হলে যেখানে বানাতে চাও সেখানে থাকো।)",
      "এই dialog-এর **Copy code** চাপো, terminal-এ paste করো (Windows: `Ctrl + V` বা right-click, Mac: `Cmd + V`), তারপর **Enter** চাপো।",
      "একাধিক লাইন থাকলে একটা একটা করে চালানো নিরাপদ। `#` দিয়ে শুরু হওয়া অংশ comment, ওগুলো না লিখলেও চলে।",
    ],
    tip: "Windows-এ `curl ... | sh` বা `brew` দেখলে ওটা Mac/Linux-এর command। Windows-এর জন্য starter lesson-এর PowerShell command ব্যবহার করো।",
  },
  {
    id: "jupyterlab-terminal",
    label: "JupyterLab Terminal",
    steps: [
      "JupyterLab চালু না থাকলে terminal-এ `cd ~/dev/python-bootcamp` তারপর `uv run jupyter lab`।",
      "JupyterLab-এ **File → New → Terminal** চাপো। browser-এর ভেতরে একটা terminal tab খুলবে, project folder থেকেই।",
      "এই dialog-এর **Copy code** চাপো, ওই terminal-এ paste করো আর **Enter** চাপো।",
    ],
    tip: "ছোট একটা command হলে notebook cell-এও চালাতে পারো, সামনে `!` দিয়ে, যেমন `!uv --version`। তবে `uv add` দিয়ে নতুন library আনার পর notebook-এর kernel **Restart** করতে হয়।",
  },
];

const PYTHON_LANGUAGES = new Set(["python", "py"]);
const SHELL_LANGUAGES = new Set(["bash", "sh", "shell", "zsh", "console"]);

export function runGuideKind(language?: string): RunGuideKind | null {
  const lang = language?.toLowerCase();
  if (!lang) return null;
  if (PYTHON_LANGUAGES.has(lang)) return "python";
  if (SHELL_LANGUAGES.has(lang)) return "shell";
  return null;
}

export function runGuideEnvs(kind: RunGuideKind): RunGuideEnv[] {
  return kind === "python" ? PYTHON_ENVS : SHELL_ENVS;
}

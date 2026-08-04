export const commitTypes = [
  {
    type: "feat",
    description: "Adds a new feature.",
    example: "feat(auth): add login page",
  },

  {
    type: "fix",
    description: "Fixes a bug.",
    example: "fix(api): prevent null response",
  },

  {
    type: "docs",
    description: "Documentation only.",
    example: "docs: update README",
  },

  {
    type: "style",
    description: "Changes formatting without changing behavior.",
    example: "style: format CSS",
  },

  {
    type: "refactor",
    description: "Rewrites code without changing behavior.",
    example: "refactor: simplify validation logic",
  },

  {
    type: "",
    description: "",
    example: "",
  },

  {
    type: "perf",
    description: "Improves performance.",
    example: "perf: optimize search",
  },

  {
    type: "test",
    description: "Adds or updates tests.",
    example: "test: add validation tests",
  },

  {
    type: "build",
    description: "Changes build tools or dependencies.",
    example: "build: update dependencies",
  },

  {
    type: "ops",
    description: "Changes infrastructure or deployment.",
    example: "ops: update deployment workflow",
  },

  {
    type: "chore",
    description: "General maintenance tasks.",
    example: "chore: clean project structure",
  },
];

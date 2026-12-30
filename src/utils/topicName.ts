const names: Record<string, string> = {
  ai: "AI",
  llm: "Language models",
  evals: "Evaluations",
  codex: "Codex",
  "magic-the-gathering": "Magic: The Gathering",
  scryfall: "Scryfall",
};

export const topicName = (tag: string) =>
  names[tag] ?? tag.charAt(0).toUpperCase() + tag.slice(1).replaceAll("-", " ");

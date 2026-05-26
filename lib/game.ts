import type { PackId, Vibe } from "./types";
import { getPackById } from "./packs";

export function shuffle<T>(array: T[]): T[] {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const vibePrefixes: Record<Vibe, string[]> = {
  cozy: ["Take your time with this one:", "Softly consider:"],
  deep: ["Go honest:", "Sit with this:"],
  fun: ["Quick and playful:", "Don't overthink —"],
  bold: ["Brave answer only:", "No safe answers:"],
};

const remixOpeners = [
  "Finish this sentence:",
  "Tell a story about:",
  "What would change if:",
  "Compare your answers on:",
];

export function buildDeck(packId: PackId): string[] {
  const pack = getPackById(packId);
  if (!pack) return [];
  return shuffle(pack.cards);
}

export function applyVibeToCard(card: string, vibe: Vibe): string {
  const prefixes = vibePrefixes[vibe];
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  return `${prefix} ${card}`;
}

export function remixCard(card: string): string {
  const opener = remixOpeners[Math.floor(Math.random() * remixOpeners.length)];
  const shortened =
    card.length > 80 ? card.slice(0, 77).trim() + "…" : card;
  return `${opener} "${shortened}"`;
}

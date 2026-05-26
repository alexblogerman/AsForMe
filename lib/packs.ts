import type { Pack, Relationship } from "./types";

export const relationships: {
  id: Relationship;
  label: string;
  emoji: string;
}[] = [
  { id: "couples", label: "Couples", emoji: "💕" },
  { id: "friends", label: "Friends", emoji: "✨" },
  { id: "family", label: "Family", emoji: "🏠" },
  { id: "strangers", label: "New faces", emoji: "👋" },
];

export const vibes = [
  { id: "cozy" as const, label: "Cozy", emoji: "🕯️" },
  { id: "deep" as const, label: "Deep", emoji: "🌊" },
  { id: "fun" as const, label: "Fun", emoji: "😄" },
  { id: "bold" as const, label: "Bold", emoji: "🔥" },
];

export const packs: Pack[] = [
  {
    id: "date-night",
    name: "Date Night",
    description: "Intimacy, laughter, and honesty for two.",
    relationships: ["couples"],
    color: "bg-pink-brand",
    accent: "text-pink-brand",
    cards: [
      "What's a small moment with me you still think about?",
      "When do you feel most loved by me — and how can I do more of that?",
      "What's something you've wanted to try together but haven't said out loud?",
      "If our relationship had a soundtrack tonight, what three songs would be on it?",
      "What's one habit of mine you secretly find charming?",
      "Describe your ideal ordinary Tuesday with me.",
      "What's a fear about us you've never named?",
      "What did you learn about love from your family — and what do you want to do differently?",
      "When did you last feel proud of us?",
      "What's a dream we could start this month, not someday?",
      "What does 'being seen' by me feel like — or what would make it stronger?",
      "If you could ask me one question with a guaranteed honest answer, what would it be?",
    ],
  },
  {
    id: "deep-friends",
    name: "Deep Friends",
    description: "Beyond the group chat.",
    relationships: ["friends"],
    color: "bg-cyan-brand",
    accent: "text-cyan-brand",
    cards: [
      "What's changed in your life since we became close?",
      "Who in your life do you wish you talked to more honestly?",
      "What's a belief you held five years ago that you've let go of?",
      "When do you feel most like yourself around people?",
      "What's something you're working on that you don't post about?",
      "Describe a time a friend showed up for you in a way you'll never forget.",
      "What kind of friend do you want to be this year?",
      "What's a compliment you struggle to believe — and why?",
      "If we could take a trip anywhere with no budget, where and why?",
      "What's one thing you'd want me to know if we didn't talk for a year?",
      "What does loyalty mean to you in friendship?",
      "What's a question you wish people asked you more often?",
    ],
  },
  {
    id: "family-table",
    name: "Family Table",
    description: "Everyone at the table, all ages welcome.",
    relationships: ["family"],
    color: "bg-yellow-brand",
    accent: "text-yellow-600",
    cards: [
      "What's your favorite family tradition — and why does it matter?",
      "What's something you learned from a parent or guardian that you still use?",
      "Describe a meal you remember vividly. Who was there?",
      "What's one thing you're grateful for about this family right now?",
      "If you could relive one family vacation day, which would you pick?",
      "What's a skill someone here taught you that you're proud of?",
      "What's a funny story about our family we should tell more?",
      "What's something kind you saw someone here do recently?",
      "If our family had a motto, what should it be?",
      "What's one way we could make dinners together more fun?",
      "What's a hope you have for our family this year?",
      "What's one question you've always wanted to ask someone here?",
    ],
  },
  {
    id: "strangers",
    name: "Strangers Welcome",
    description: "Break the ice without the awkward.",
    relationships: ["strangers"],
    color: "bg-dark-brand",
    accent: "text-dark-brand",
    cards: [
      "What's something you're excited about this week?",
      "If you could instantly master a hobby, what would you pick?",
      "What's the best conversation you've had with someone you just met?",
      "Coffee, tea, or something else — and what does that say about you?",
      "What's a place in your city you'd take a visitor first?",
      "What's a small thing that made your day recently?",
      "Are you more of a planner or a 'see what happens' person?",
      "What's a book, show, or song you've recommended lately?",
      "What's a skill you have that surprises people?",
      "If you could have dinner with anyone living, who and why?",
      "What's something most people misunderstand about your work or studies?",
      "What's one question you love being asked?",
    ],
  },
];

export function getPacksForRelationship(relationship: Relationship): Pack[] {
  return packs.filter((p) => p.relationships.includes(relationship));
}

export function getPackById(id: string): Pack | undefined {
  return packs.find((p) => p.id === id);
}

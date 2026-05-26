export type Relationship = "couples" | "friends" | "family" | "strangers";

export type Vibe = "cozy" | "deep" | "fun" | "bold";

export type PackId =
  | "date-night"
  | "deep-friends"
  | "family-table"
  | "strangers";

export interface Pack {
  id: PackId;
  name: string;
  description: string;
  relationships: Relationship[];
  color: string;
  accent: string;
  cards: string[];
}

export interface GameSession {
  packId: PackId;
  relationship: Relationship;
  vibe: Vibe;
  deck: string[];
  currentIndex: number;
  seen: string[];
}

import type { Metadata } from "next";
import PlayApp from "@/components/app/PlayApp";

export const metadata: Metadata = {
  title: "Play — AS FOR ME",
  description: "Draw a card. Start talking.",
};

export default function PlayPage() {
  return <PlayApp />;
}

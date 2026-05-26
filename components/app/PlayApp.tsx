"use client";

import { useCallback, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Home, Sparkles, SkipForward } from "lucide-react";
import type { Pack, Relationship, Vibe } from "@/lib/types";
import { relationships, vibes, getPacksForRelationship } from "@/lib/packs";
import { applyVibeToCard, buildDeck, remixCard } from "@/lib/game";

type Step = "who" | "pack" | "vibe" | "play" | "done";

export default function PlayApp() {
  const [step, setStep] = useState<Step>("who");
  const [relationship, setRelationship] = useState<Relationship | null>(null);
  const [pack, setPack] = useState<Pack | null>(null);
  const [vibe, setVibe] = useState<Vibe | null>(null);
  const [deck, setDeck] = useState<string[]>([]);
  const [index, setIndex] = useState(0);
  const [displayCard, setDisplayCard] = useState("");
  const [remixUsed, setRemixUsed] = useState(false);

  const availablePacks = useMemo(
    () => (relationship ? getPacksForRelationship(relationship) : []),
    [relationship]
  );

  const startGame = useCallback(
    (selectedPack: Pack, selectedVibe: Vibe) => {
      const shuffled = buildDeck(selectedPack.id);
      setPack(selectedPack);
      setVibe(selectedVibe);
      setDeck(shuffled);
      setIndex(0);
      setRemixUsed(false);
      setDisplayCard(applyVibeToCard(shuffled[0], selectedVibe));
      setStep("play");
    },
    []
  );

  const goNext = useCallback(() => {
    if (!pack || !vibe) return;
    const nextIndex = index + 1;
    if (nextIndex >= deck.length) {
      setStep("done");
      return;
    }
    setIndex(nextIndex);
    setRemixUsed(false);
    setDisplayCard(applyVibeToCard(deck[nextIndex], vibe));
  }, [deck, index, pack, vibe]);

  const skipCard = useCallback(() => {
    goNext();
  }, [goNext]);

  const handleRemix = useCallback(() => {
    if (!displayCard || remixUsed) return;
    setDisplayCard(remixCard(displayCard));
    setRemixUsed(true);
  }, [displayCard, remixUsed]);

  const reset = () => {
    setStep("who");
    setRelationship(null);
    setPack(null);
    setVibe(null);
    setDeck([]);
    setIndex(0);
    setDisplayCard("");
  };

  const progress =
    deck.length > 0 ? Math.round(((index + 1) / deck.length) * 100) : 0;

  return (
    <div className="mx-auto flex min-h-[100dvh] max-w-md flex-col bg-dark-brand text-white">
      <header className="flex items-center justify-between px-5 pb-2 pt-[max(1rem,env(safe-area-inset-top))]">
        {step !== "who" && step !== "done" ? (
          <button
            type="button"
            onClick={() => {
              if (step === "play") setStep("vibe");
              else if (step === "vibe") setStep("pack");
              else if (step === "pack") setStep("who");
            }}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10"
            aria-label="Back"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
        ) : (
          <Link
            href="/"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10"
            aria-label="Home"
          >
            <Home className="h-5 w-5" />
          </Link>
        )}
        <span className="font-clash text-lg font-bold text-pink-brand">
          AS FOR ME
        </span>
        <div className="w-10" />
      </header>

      <AnimatePresence mode="wait">
        {step === "who" && (
          <motion.div
            key="who"
            className="flex flex-1 flex-col px-5 pb-8"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <h1 className="font-clash text-3xl font-bold">Who&apos;s playing?</h1>
            <p className="mt-2 text-white/60">
              We&apos;ll pick the right deck for your group.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-3">
              {relationships.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    setRelationship(r.id);
                    setStep("pack");
                  }}
                  className="rounded-2xl bg-white/10 p-5 text-left transition-colors hover:bg-white/15 active:scale-[0.98]"
                >
                  <span className="text-3xl">{r.emoji}</span>
                  <p className="mt-2 font-clash text-lg font-bold">{r.label}</p>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {step === "pack" && (
          <motion.div
            key="pack"
            className="flex flex-1 flex-col px-5 pb-8"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <h1 className="font-clash text-3xl font-bold">Choose a pack</h1>
            <p className="mt-2 text-white/60">12 cards · ~20 min</p>
            <div className="mt-6 space-y-3">
              {availablePacks.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setPack(p);
                    setStep("vibe");
                  }}
                  className="flex w-full items-center gap-4 rounded-2xl bg-white/10 p-4 text-left transition-colors hover:bg-white/15 active:scale-[0.98]"
                >
                  <div
                    className={`h-14 w-10 shrink-0 rounded-lg ${p.color} ${
                      p.id === "strangers" ? "" : ""
                    }`}
                  />
                  <div>
                    <p className="font-clash text-lg font-bold">{p.name}</p>
                    <p className="text-sm text-white/60">{p.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {step === "vibe" && pack && (
          <motion.div
            key="vibe"
            className="flex flex-1 flex-col px-5 pb-8"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <h1 className="font-clash text-3xl font-bold">Set the vibe</h1>
            <p className="mt-2 text-white/60">
              Playing <span className="text-white">{pack.name}</span>
            </p>
            <div className="mt-8 grid grid-cols-2 gap-3">
              {vibes.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => startGame(pack, v.id)}
                  className="rounded-2xl bg-white/10 p-5 text-left transition-colors hover:bg-white/15 active:scale-[0.98]"
                >
                  <span className="text-3xl">{v.emoji}</span>
                  <p className="mt-2 font-clash text-lg font-bold">{v.label}</p>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {step === "play" && pack && (
          <motion.div
            key="play"
            className="flex flex-1 flex-col px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="mb-4 flex items-center justify-between text-sm text-white/50">
              <span>{pack.name}</span>
              <span>
                {index + 1} / {deck.length}
              </span>
            </div>
            <div className="mb-6 h-1 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full bg-pink-brand transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>

            <motion.div
              key={displayCard}
              className={`flex flex-1 flex-col justify-center rounded-3xl p-8 ${pack.color} ${
                pack.id === "strangers" ? "text-white" : "text-dark-brand"
              }`}
              initial={{ rotateY: 90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
            >
              <p className="text-xs font-semibold uppercase tracking-widest opacity-70">
                Your card
              </p>
              <p className="mt-4 font-clash text-2xl font-bold leading-snug md:text-3xl">
                {displayCard}
              </p>
            </motion.div>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={handleRemix}
                disabled={remixUsed}
                className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/20 py-4 text-sm font-semibold disabled:opacity-40"
              >
                <Sparkles className="h-4 w-4" />
                {remixUsed ? "Remixed" : "AI remix"}
              </button>
              <button
                type="button"
                onClick={skipCard}
                className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-white/10"
                aria-label="Skip"
              >
                <SkipForward className="h-5 w-5" />
              </button>
            </div>

            <button
              type="button"
              onClick={goNext}
              className="mt-3 w-full rounded-full bg-pink-brand py-4 font-semibold text-white transition-transform active:scale-[0.98]"
            >
              Next card →
            </button>
          </motion.div>
        )}

        {step === "done" && (
          <motion.div
            key="done"
            className="flex flex-1 flex-col items-center justify-center px-5 pb-8 text-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <span className="text-5xl">🎉</span>
            <h1 className="mt-4 font-clash text-3xl font-bold">
              Great conversation!
            </h1>
            <p className="mt-2 max-w-xs text-white/60">
              You finished the deck. Same pack again or try a new vibe?
            </p>
            <button
              type="button"
              onClick={() => {
                if (pack && vibe) startGame(pack, vibe);
              }}
              className="mt-8 w-full max-w-xs rounded-full bg-pink-brand py-4 font-semibold"
            >
              Play again
            </button>
            <button
              type="button"
              onClick={reset}
              className="mt-3 text-sm text-white/50 underline"
            >
              Choose another pack
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

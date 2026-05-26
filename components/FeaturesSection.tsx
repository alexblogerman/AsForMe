"use client";

import { motion } from "framer-motion";
import { Brain, Layers, Shuffle, Zap } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI that reads the room",
    description:
      "Tone-aware prompts that match your relationship, mood, and setting.",
  },
  {
    icon: Layers,
    title: "Curated packs",
    description:
      "Expert-designed decks for couples, friends, families, and strangers.",
  },
  {
    icon: Shuffle,
    title: "Infinite remix",
    description:
      "Never run out — AI generates fresh cards from your conversation history.",
  },
  {
    icon: Zap,
    title: "One-tap play",
    description:
      "No setup, no rules to memorize. Draw a card and start talking.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-clash text-3xl font-bold text-dark-brand md:text-5xl">
          Built for real moments
        </h2>

        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              className="flex gap-4 rounded-2xl border border-gray-100 p-6"
              initial={{ opacity: 0, x: i % 2 === 0 ? -16 : 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-pink-brand/10">
                <feature.icon className="h-6 w-6 text-pink-brand" />
              </div>
              <div>
                <h3 className="font-clash text-lg font-bold text-dark-brand">
                  {feature.title}
                </h3>
                <p className="mt-1 text-[#666]">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

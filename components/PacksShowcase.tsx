"use client";

import { motion } from "framer-motion";

const packs = [
  {
    name: "Date Night",
    color: "bg-pink-brand",
    description: "Spark intimacy and laughter on your next evening in.",
    cards: 48,
  },
  {
    name: "Deep Friends",
    color: "bg-cyan-brand",
    description: "Go beyond the group chat with questions that matter.",
    cards: 52,
  },
  {
    name: "Family Table",
    color: "bg-yellow-brand",
    description: "Kid-safe prompts that bring everyone into the conversation.",
    cards: 40,
  },
  {
    name: "Strangers Welcome",
    color: "bg-dark-brand",
    description: "Break the ice at parties, trips, and first hangs.",
    cards: 36,
  },
];

export default function PacksShowcase() {
  return (
    <section className="px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-clash text-3xl font-bold text-dark-brand md:text-5xl">
          Packs for every connection
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-[#666]">
          Curated decks for couples, friends, families, and new faces — plus AI
          remixes that adapt to your group.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {packs.map((pack, i) => (
            <motion.article
              key={pack.name}
              className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-md"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div
                className={`${pack.color} flex h-32 items-end p-4 ${
                  pack.color === "bg-dark-brand" ? "text-white" : "text-dark-brand"
                }`}
              >
                <span className="font-clash text-xl font-bold">{pack.name}</span>
              </div>
              <div className="p-4">
                <p className="text-sm text-[#666]">{pack.description}</p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-pink-brand">
                  {pack.cards} cards
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

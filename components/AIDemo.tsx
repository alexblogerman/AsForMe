"use client";

import { motion } from "framer-motion";
import { MessageCircle, Sparkles } from "lucide-react";

const samplePrompts = [
  "What's something you've never told me but always wanted to?",
  "If we could relive one day together, which would you pick?",
  "What does feeling truly seen mean to you?",
];

export default function AIDemo() {
  return (
    <section className="bg-dark-brand px-6 py-20 text-white md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center md:mb-16">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-cyan-brand">
            <Sparkles className="h-4 w-4" />
            AI-powered
          </span>
          <h2 className="font-clash text-3xl font-bold md:text-5xl">
            Questions that fit the moment
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-inter text-lg text-white/70">
            Our AI reads the room — tone, relationship, and vibe — then serves
            cards that spark real talk, not small talk.
          </p>
        </div>

        <motion.div
          className="mx-auto max-w-md overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-4 flex items-center gap-2 text-cyan-brand">
            <MessageCircle className="h-5 w-5" />
            <span className="text-sm font-semibold">Tonight · Couples</span>
          </div>
          <div className="space-y-3">
            {samplePrompts.map((prompt, i) => (
              <motion.div
                key={prompt}
                className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  i === 1
                    ? "bg-pink-brand font-medium text-white"
                    : "bg-white/10 text-white/80"
                }`}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                {prompt}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

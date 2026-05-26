"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "We put our phones in a bowl and played for two hours. Best date night in years.",
    author: "Maya & Jordan",
    context: "Couple, 3 years together",
  },
  {
    quote:
      "My teenager actually talked at dinner. I didn't think that was possible anymore.",
    author: "David R.",
    context: "Parent of two",
  },
  {
    quote:
      "Brought this to a house party. Strangers left as friends. Wild.",
    author: "Priya K.",
    context: "Host & designer",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-dark-brand px-6 py-20 text-white md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-clash text-3xl font-bold md:text-5xl">
          People are talking — for real
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={t.author}
              className="rounded-2xl bg-white/5 p-6 backdrop-blur"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <p className="text-lg leading-relaxed text-white/90">
                &ldquo;{t.quote}&rdquo;
              </p>
              <footer className="mt-4">
                <cite className="not-italic font-semibold text-cyan-brand">
                  {t.author}
                </cite>
                <p className="text-sm text-white/50">{t.context}</p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

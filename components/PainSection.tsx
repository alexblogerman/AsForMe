"use client";

import { motion } from "framer-motion";
import { Smartphone, Users, MessageSquareOff } from "lucide-react";

const pains = [
  {
    icon: Smartphone,
    title: "Screens over stories",
    body: "We're together in the same room but worlds apart — thumbs scrolling while connection waits.",
  },
  {
    icon: MessageSquareOff,
    title: "Same small talk",
    body: '"How was your day?" runs on repeat. You want depth but don\'t know where to start.',
  },
  {
    icon: Users,
    title: "Awkward silences",
    body: "New friends, first dates, family dinners — the pause feels longer than the conversation.",
  },
];

export default function PainSection() {
  return (
    <section className="bg-gray-50 px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-clash text-3xl font-bold text-dark-brand md:text-5xl">
          Sound familiar?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-lg text-[#666]">
          Real connection shouldn&apos;t feel this hard. AS FOR ME gives you a
          reason to put the phone down.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {pains.map((item, i) => (
            <motion.div
              key={item.title}
              className="rounded-2xl bg-white p-8 shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
            >
              <item.icon className="h-10 w-10 text-pink-brand" strokeWidth={1.5} />
              <h3 className="mt-4 font-clash text-xl font-bold text-dark-brand">
                {item.title}
              </h3>
              <p className="mt-2 text-[#666]">{item.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

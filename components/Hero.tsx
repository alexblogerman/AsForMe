"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Apple, Play } from "lucide-react";

const cardVariants = {
  float: {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      ease: "easeInOut",
      repeat: Infinity,
    },
  },
};

const cards = [
  { color: "bg-pink-brand", rotate: -8, zIndex: 1, delay: 0 },
  { color: "bg-cyan-brand", rotate: 0, zIndex: 2, delay: 0.15 },
  { color: "bg-yellow-brand", rotate: 8, zIndex: 3, delay: 0.3 },
];

export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col">
      <header className="absolute left-0 right-0 top-0 z-20 px-6 py-6 md:px-10">
        <span className="font-clash text-[24px] font-bold text-pink-brand">
          AS FOR ME
        </span>
      </header>

      <div className="flex flex-1 flex-col items-center justify-center px-6 pb-16 pt-24 text-center">
        <div className="relative mb-10 h-48 w-full max-w-md sm:h-56">
          {cards.map((card, i) => (
            <motion.div
              key={card.color}
              className={`absolute left-1/2 top-1/2 h-40 w-28 -translate-x-1/2 -translate-y-1/2 rounded-2xl shadow-lg sm:h-44 sm:w-32 ${card.color}`}
              style={{
                rotate: `${card.rotate}deg`,
                zIndex: card.zIndex,
              }}
              variants={cardVariants}
              animate="float"
              transition={{
                delay: card.delay,
              }}
            />
          ))}
        </div>

        <motion.h1
          className="font-clash text-[40px] font-extrabold leading-tight text-dark-brand sm:text-[64px]"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Stop Scrolling.
          <br />
          Start Talking.
        </motion.h1>

        <motion.p
          className="mt-4 max-w-lg font-inter text-xl font-normal text-[#666]"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          Go deeper with anyone — couples, friends, kids, strangers.
        </motion.p>

        <motion.div
          className="mt-8 flex flex-col items-center gap-6"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Link
            href="/play"
            className="rounded-full bg-pink-brand px-8 py-4 font-inter text-base font-semibold text-white transition-transform hover:scale-105"
          >
            Play now — it&apos;s free →
          </Link>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <div className="flex items-center gap-2 rounded-xl bg-gray-200 px-4 py-2.5 text-gray-600">
              <Apple className="h-5 w-5" aria-hidden />
              <span className="text-sm font-medium">App Store</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-gray-200 px-4 py-2.5 text-gray-600">
              <Play className="h-5 w-5 fill-current" aria-hidden />
              <span className="text-sm font-medium">Google Play</span>
            </div>
          </div>

          <p className="text-sm text-[#666]">
            ❤️ Join 24,000+ people having real conversations
          </p>
        </motion.div>
      </div>
    </section>
  );
}

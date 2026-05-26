"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Free Trial",
    price: "$0",
    period: "3 days",
    highlight: false,
    features: [
      "All core packs",
      "AI remix (limited)",
      "Up to 4 players",
    ],
    cta: "Start Free Trial",
  },
  {
    name: "Premium",
    price: "$4.99",
    period: "/ month",
    highlight: true,
    features: [
      "Unlimited AI remix",
      "All packs + new releases",
      "Custom group profiles",
      "Offline mode",
    ],
    cta: "Try Free for 3 Days",
  },
  {
    name: "Annual",
    price: "$39.99",
    period: "/ year",
    highlight: false,
    features: [
      "Everything in Premium",
      "Save 33%",
      "Early access packs",
    ],
    cta: "Go Annual",
  },
];

export default function Pricing() {
  return (
    <section className="px-6 py-20 md:px-10 md:py-28" id="pricing">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-clash text-3xl font-bold text-dark-brand md:text-5xl">
          Simple pricing
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-lg text-[#666]">
          Start free. Cancel anytime. Your conversations are worth it.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              className={`relative rounded-2xl border p-8 ${
                plan.highlight
                  ? "border-pink-brand bg-pink-brand/5 shadow-lg"
                  : "border-gray-200 bg-white"
              }`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              {plan.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-pink-brand px-3 py-0.5 text-xs font-semibold text-white">
                  Most popular
                </span>
              )}
              <h3 className="font-clash text-xl font-bold text-dark-brand">
                {plan.name}
              </h3>
              <p className="mt-2">
                <span className="font-clash text-4xl font-bold text-dark-brand">
                  {plan.price}
                </span>
                <span className="text-[#666]">{plan.period}</span>
              </p>
              <ul className="mt-6 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-[#666]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-pink-brand" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/play"
                className={`mt-8 block w-full rounded-full py-3 text-center font-semibold transition-transform hover:scale-105 ${
                  plan.highlight
                    ? "bg-pink-brand text-white"
                    : "bg-dark-brand text-white"
                }`}
              >
                {plan.highlight ? "Play free" : plan.cta}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

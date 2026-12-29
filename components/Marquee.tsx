"use client";

import { motion } from "framer-motion";

export function Marquee({
  items,
  speed = 40,
}: {
  items: string[];
  speed?: number;
}) {
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-[#0f0f0f] py-4">
      <motion.div
        className="flex gap-14 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration: speed }}
      >
        {[...items, ...items].map((it, i) => (
          <span
            key={i}
            className="font-[family-name:var(--font-display)] text-lg font-bold tracking-wide text-[#f26b1d]"
          >
            {it}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
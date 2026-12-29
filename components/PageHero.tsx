"use client";

import { motion } from "framer-motion";

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image?: string;
  height?: "sm" | "md" | "lg";
};

const heights = {
  sm: "min-h-[45vh]",
  md: "min-h-[55vh]",
  lg: "min-h-[65vh]",
};

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image = "/gallery/1.jpg",
  height = "md",
}: Props) {
  return (
    <section
      className={`relative flex items-end overflow-hidden border-b border-white/10 ${heights[height]}`}
    >
      <div
        aria-hidden
        className="absolute inset-0 scale-105 bg-cover bg-center"
        style={{ backgroundImage: `url('${image}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/85 to-[#0f0f0f]/50" />

      <div className="relative mx-auto w-full max-w-[1400px] px-6 pb-16 pt-32 lg:px-10 lg:pb-20">
        {eyebrow && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#f26b1d]"
          >
            {eyebrow}
          </motion.p>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-4 max-w-4xl font-[family-name:var(--font-display)] text-4xl font-extrabold leading-[0.98] tracking-tight text-white lg:text-6xl"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
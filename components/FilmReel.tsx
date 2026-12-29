"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const frames = [
  "/gallery/1.jpg",
  "/gallery/2.jpg",
  "/gallery/3.jpg",
  "/gallery/4.jpg",
  "/gallery/5.jpg",
  "/gallery/6.jpg",
  "/gallery/7.jpg",
  "/gallery/8.jpg",
];

export function FilmReel() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-70%"]);

  return (
    <section ref={ref} className="relative border-y border-white/10 bg-[#0f0f0f]" style={{ height: "300vh" }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="mx-auto w-full max-w-[1400px] px-6 lg:px-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#f26b1d]">
            The reel
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-extrabold leading-tight text-white lg:text-5xl">
            Events, frame by frame.
          </h2>
        </div>

        <motion.div style={{ x }} className="mt-10 flex gap-6 pl-6 lg:pl-10">
          {frames.map((src, i) => (
            <div
              key={src}
              className="relative flex-none w-[70vw] max-w-[640px] aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-[#1a1a1a]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
              <div className="absolute bottom-4 left-4 rounded-full bg-black/60 px-3 py-1 text-xs font-bold uppercase tracking-widest text-white backdrop-blur">
                {String(i + 1).padStart(2, "0")} / {String(frames.length).padStart(2, "0")}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
"use client";

import { useState } from "react";
import { Lightbox } from "@/components/Lightbox";

const images = Array.from({ length: 12 }, (_, i) => `/gallery/${i + 1}.jpg`);

export function WorkGrid() {
  const [index, setIndex] = useState<number | null>(null);

  return (
    <>
      <div className="columns-2 gap-3 md:columns-3 lg:columns-4 [&>*]:mb-3">
        {images.map((src, i) => (
          <button
            key={src}
            onClick={() => setIndex(i)}
            className="block w-full break-inside-avoid overflow-hidden rounded-xl border border-white/10 bg-[#1a1a1a] text-left"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt=""
              className="w-full object-cover transition duration-500 hover:scale-[1.03]"
              loading="lazy"
            />
          </button>
        ))}
      </div>

      <Lightbox
        images={images}
        index={index}
        onClose={() => setIndex(null)}
        onNav={setIndex}
      />
    </>
  );
}
"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { inventory, categories } from "@/lib/inventory";
import { site } from "@/lib/site";

export function InventoryGrid() {
  const locale = useLocale();
  const t = useTranslations("inventory");
  const [filter, setFilter] = useState<string>("all");

  const items =
    filter === "all"
      ? inventory
      : inventory.filter((i) => i.category === filter);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setFilter("all")}
          className={
            "rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest transition " +
            (filter === "all"
              ? "bg-[#f26b1d] text-white"
              : "border border-white/15 text-white/70 hover:border-[#f26b1d] hover:text-white")
          }
        >
          {t("filterAll")}
        </button>
        {categories.map((c) => (
          <button
            key={c.key}
            onClick={() => setFilter(c.key)}
            className={
              "rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest transition " +
              (filter === c.key
                ? "bg-[#f26b1d] text-white"
                : "border border-white/15 text-white/70 hover:border-[#f26b1d] hover:text-white")
            }
          >
            {locale === "sw" ? c.sw : c.en}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const name = locale === "sw" ? item.nameSw : item.name;
          const desc = locale === "sw" ? item.descSw : item.desc;
          const unit = locale === "sw" ? item.unitSw : item.unit;
          return (
            <div
              key={item.id}
              className="flex flex-col rounded-2xl border border-white/10 bg-[#1a1a1a] p-5"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-xl bg-[#0f0f0f]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={name}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <h3 className="mt-4 font-[family-name:var(--font-display)] text-lg font-bold text-white">
                {name}
              </h3>
              <p className="mt-1 text-xs text-[#f26b1d]">{unit}</p>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-white/60">
                {desc}
              </p>
              <a
                href={`${site.whatsapp}?text=${encodeURIComponent(
                  `Hi ComnKash Events, I'd like to book ${name}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#f26b1d] hover:underline"
              >
                {t("bookThis")}
                <span aria-hidden>→</span>
              </a>
            </div>
          );
        })}
      </div>
    </div>
  );
}
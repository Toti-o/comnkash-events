"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { site } from "@/lib/site";

const eventTypes = ["wedding", "birthday", "corporate", "ruracio", "graduation", "other"] as const;

export function QuoteCalculator() {
  const t = useTranslations("calculator");
  const [guests, setGuests] = useState(100);
  const [eventType, setEventType] = useState<(typeof eventTypes)[number]>("wedding");

  const chairs = Math.max(guests, 20);
  const tables = Math.ceil(guests / 8);
  const tents = Math.ceil(guests / 80);
  const settings = chairs;

  const message = `Hi ComnKash Events, I'm planning a ${eventType} for ${guests} guests. I'd like a quote for ${chairs} chairs, ${tables} tables, ${tents} tent(s), and ${settings} table settings.`;

  return (
    <div className="rounded-2xl border border-white/10 bg-[#1a1a1a] p-8">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-widest text-white/60">
            {t("eventType")}
          </label>
          <select
            value={eventType}
            onChange={(e) => setEventType(e.target.value as (typeof eventTypes)[number])}
            className="w-full rounded-lg border border-white/15 bg-[#0f0f0f] px-4 py-3 text-sm text-white"
          >
            {eventTypes.map((et) => (
              <option key={et} value={et} className="bg-[#0f0f0f]">
                {t(`types.${et}`)}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-widest text-white/60">
            {t("guests")}
          </label>
          <input
            type="number"
            min={20}
            max={2000}
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value) || 20)}
            className="w-full rounded-lg border border-white/15 bg-[#0f0f0f] px-4 py-3 text-sm text-white"
          />
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: t("chairs"), value: chairs },
          { label: t("tables"), value: tables },
          { label: t("tents"), value: tents },
          { label: t("settings"), value: settings },
        ].map((x) => (
          <div key={x.label} className="rounded-xl border border-white/10 bg-[#0f0f0f] p-4">
            <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#f26b1d]">
              {x.value}
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-widest text-white/60">
              {x.label}
            </p>
          </div>
        ))}
      </div>

      <a
        href={`${site.whatsapp}?text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#f26b1d] px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-white hover:bg-[#ff7a30]"
      >
        {t("cta")}
      </a>
    </div>
  );
}
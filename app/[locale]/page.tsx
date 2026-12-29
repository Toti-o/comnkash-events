import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight, Phone } from "lucide-react";
import { Link } from "@/lib/navigation";
import { site } from "@/lib/site";
import { Reveal } from "@/components/Reveal";
import { RevealText } from "@/components/RevealText";
import { Counter } from "@/components/Counter";
import { Marquee } from "@/components/Marquee";
import { Magnetic } from "@/components/Magnetic";
import { ParallaxImage } from "@/components/ParallaxImage";
import { FilmReel } from "@/components/FilmReel";
import { QuoteCalculator } from "@/components/QuoteCalculator";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "hero" });
  const ts = await getTranslations({ locale, namespace: "services" });
  const ti = await getTranslations({ locale, namespace: "inventory" });
  const tg = await getTranslations({ locale, namespace: "gallery" });
  const tst = await getTranslations({ locale, namespace: "story" });
  const tc = await getTranslations({ locale, namespace: "contact" });
  const tcalc = await getTranslations({ locale, namespace: "calculator" });

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[90vh] flex items-end overflow-hidden border-b border-white/10">
        <div
          aria-hidden
          className="absolute inset-0 scale-105 bg-cover bg-center"
          style={{ backgroundImage: "url('/gallery/1.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/80 to-[#0f0f0f]/40" />

        {/* Animated orange glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 top-10 h-[40rem] w-[40rem] rounded-full bg-[#f26b1d]/20 blur-3xl animate-pulse"
        />

        <div className="relative mx-auto w-full max-w-[1400px] px-6 pb-24 pt-40 lg:px-10 lg:pb-32">
          <Reveal>
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#f26b1d]">
              {t("eyebrow")}
            </p>
          </Reveal>

          <RevealText
            text={t("headline")}
            as="h1"
            delay={0.1}
            className="mt-6 max-w-4xl font-[family-name:var(--font-display)] text-[clamp(2.75rem,7vw,5.5rem)] font-extrabold leading-[0.95] tracking-tight text-white"
          />

          <Reveal delay={0.4}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75 lg:text-xl">
              {t("subline")}
            </p>
          </Reveal>

          <Reveal delay={0.5}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Magnetic>
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#f26b1d] px-7 py-4 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-[#ff7a30]"
                >
                  {t("ctaBook")}
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </a>
              </Magnetic>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-4 text-xs font-bold uppercase tracking-widest text-white transition hover:border-[#f26b1d] hover:text-[#f26b1d]"
              >
                {t("ctaWork")}
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.6}>
            <div className="mt-12 flex flex-wrap gap-3">
              {["trust1", "trust2", "trust3", "trust4", "trust5"].map((k) => (
                <span
                  key={k}
                  className="rounded-full border border-white/15 bg-black/40 px-4 py-1.5 text-xs font-semibold text-white/85 backdrop-blur"
                >
                  {t(k)}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <Marquee
        items={[
          "Weddings",
          "Birthdays",
          "Corporate",
          "Ruracio",
          "Graduations",
          "Tents · Chairs · Tables",
          "Nationwide in Kenya",
        ]}
      />

      {/* STAT BAND */}
      <section className="border-b border-white/10 bg-[#0f0f0f]">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-6 px-6 py-12 sm:grid-cols-4 lg:px-10">
          <div>
            <p className="font-[family-name:var(--font-display)] text-4xl font-extrabold text-[#f26b1d]">
              <Counter to={10} suffix="+" />
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-widest text-white/60">
              Services
            </p>
          </div>
          <div>
            <p className="font-[family-name:var(--font-display)] text-4xl font-extrabold text-[#f26b1d]">
              <Counter to={22} suffix="+" />
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-widest text-white/60">
              Events delivered
            </p>
          </div>
          <div>
            <p className="font-[family-name:var(--font-display)] text-4xl font-extrabold text-[#f26b1d]">
              <Counter to={564} />
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-widest text-white/60">
              TikTok followers
            </p>
          </div>
          <div>
            <p className="font-[family-name:var(--font-display)] text-4xl font-extrabold text-[#f26b1d]">
              <Counter to={5} decimals={1} suffix="★" />
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-widest text-white/60">
              Client rating
            </p>
          </div>
        </div>
      </section>

      {/* 01 · SERVICES */}
      <section className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Reveal>
              <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#f26b1d]">
                01 · {ts("title")}
              </p>
            </Reveal>
            <RevealText
              text={ts("subtitle")}
              as="h2"
              delay={0.1}
              className="mt-4 max-w-3xl font-[family-name:var(--font-display)] text-4xl font-extrabold leading-tight text-white lg:text-5xl"
            />
          </div>
          <Reveal delay={0.2}>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#f26b1d] hover:underline"
            >
              {ts("viewAll")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {["weddings", "birthdays", "corporate", "ruracio", "decor", "chairs"].map(
            (key, i) => (
              <Reveal key={key} delay={(i % 3) * 0.08}>
                <div className="group h-full rounded-2xl border border-white/10 bg-[#1a1a1a] p-7 transition hover:-translate-y-1 hover:border-[#f26b1d]/60 hover:shadow-2xl hover:shadow-[#f26b1d]/10">
                  <p className="font-[family-name:var(--font-display)] text-sm font-bold text-[#f26b1d]">
                    0{i + 1}
                  </p>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                    {ts(`${key}.name`)}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">
                    {ts(`${key}.desc`)}
                  </p>
                </div>
              </Reveal>
            )
          )}
        </div>
      </section>

      {/* 02 · INVENTORY */}
      <section className="border-y border-white/10 bg-[#141414]">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-24 lg:grid-cols-2 lg:items-center lg:px-10">
          <div>
            <Reveal>
              <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#f26b1d]">
                02 · {ti("eyebrow")}
              </p>
            </Reveal>
            <RevealText
              text={ti("title")}
              as="h2"
              delay={0.1}
              className="mt-4 font-[family-name:var(--font-display)] text-4xl font-extrabold leading-tight text-white lg:text-5xl"
            />
            <Reveal delay={0.25}>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/70">
                {ti("body")}
              </p>
            </Reveal>
            <Reveal delay={0.35}>
              <Magnetic>
                <Link
                  href="/inventory"
                  className="mt-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#f26b1d] hover:underline"
                >
                  {t("trust5")}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Magnetic>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <div className="grid grid-cols-2 gap-3">
              {[
                "/inventory/chiavari.jpg",
                "/inventory/marquee.jpg",
                "/inventory/round-table.jpg",
                "/inventory/balloon.jpg",
              ].map((src) => (
                <ParallaxImage
                  key={src}
                  src={src}
                  className="aspect-square rounded-xl border border-white/10 bg-[#1a1a1a]"
                  strength={40}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* FILM REEL — horizontal scroll */}
      <FilmReel />

      {/* 03 · GALLERY PREVIEW */}
      <section className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Reveal>
              <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#f26b1d]">
                03 · {tg("eyebrow")}
              </p>
            </Reveal>
            <RevealText
              text={tg("title")}
              as="h2"
              delay={0.1}
              className="mt-4 font-[family-name:var(--font-display)] text-4xl font-extrabold leading-tight text-white lg:text-5xl"
            />
            <Reveal delay={0.25}>
              <p className="mt-4 max-w-xl text-base text-white/70">
                {tg("subtitle")}
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.3}>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#f26b1d] hover:underline"
            >
              {tg("cta")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n, i) => (
            <Reveal key={n} delay={(i % 4) * 0.06}>
              <div className="group aspect-[4/5] overflow-hidden rounded-xl border border-white/10 bg-[#1a1a1a]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/gallery/${n}.jpg`}
                  alt=""
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 04 · THE STANDARD */}
      <section className="border-y border-white/10 bg-[#141414]">
        <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10">
          <Reveal>
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#f26b1d]">
              04 · {tst("eyebrow")}
            </p>
          </Reveal>
          <RevealText
            text={tst("headline")}
            as="h2"
            delay={0.1}
            className="mt-6 max-w-4xl font-[family-name:var(--font-display)] text-4xl font-extrabold leading-[1.05] text-white lg:text-5xl"
          />
          <Reveal delay={0.3}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
              {tst("body")}
            </p>
          </Reveal>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {["1", "2", "3", "4"].map((n, i) => (
              <Reveal key={n} delay={i * 0.08}>
                <div className="border-t border-[#f26b1d]/40 pt-5">
                  <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#f26b1d]">
                    {tst(`stats.${n}.value`)}
                  </p>
                  <p className="mt-1 text-sm text-white/60">
                    {tst(`stats.${n}.label`)}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 05 · QUOTE CALCULATOR */}
      <section className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10">
        <Reveal>
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#f26b1d]">
            05 · {tcalc("eyebrow")}
          </p>
        </Reveal>
        <RevealText
          text={tcalc("title")}
          as="h2"
          delay={0.1}
          className="mt-4 max-w-2xl font-[family-name:var(--font-display)] text-4xl font-extrabold leading-tight text-white lg:text-5xl"
        />
        <Reveal delay={0.25}>
          <div className="mt-10">
            <QuoteCalculator />
          </div>
        </Reveal>
      </section>

      {/* 06 · CONTACT CTA */}
      <section className="border-t border-white/10 bg-[#141414]">
        <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10">
          <div className="rounded-3xl border border-[#f26b1d]/40 bg-gradient-to-br from-[#2a1508] to-[#141414] p-10 sm:p-16">
            <Reveal>
              <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#f26b1d]">
                06 · {tc("title")}
              </p>
            </Reveal>
            <RevealText
              text={tc("title")}
              as="h2"
              delay={0.1}
              className="mt-4 max-w-2xl font-[family-name:var(--font-display)] text-4xl font-extrabold leading-tight text-white lg:text-5xl"
            />
            <Reveal delay={0.3}>
              <p className="mt-4 max-w-xl text-lg text-white/70">
                {tc("subtitle")}
              </p>
            </Reveal>
            <Reveal delay={0.4}>
              <div className="mt-10 flex flex-wrap gap-4">
                <Magnetic>
                  <Link
                    href="/quote"
                    className="inline-flex items-center gap-2 rounded-full bg-[#f26b1d] px-7 py-4 text-xs font-bold uppercase tracking-widest text-white hover:bg-[#ff7a30]"
                  >
                    {t("ctaBook")}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Magnetic>
                <a
                  href={`tel:${site.phoneRaw}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-4 text-xs font-bold uppercase tracking-widest text-white hover:border-[#f26b1d]"
                >
                  <Phone className="h-4 w-4" />
                  {site.phone}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
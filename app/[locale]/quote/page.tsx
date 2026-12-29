import { getTranslations, setRequestLocale } from "next-intl/server";
import { CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { PageHero } from "@/components/PageHero";
import { BookingForm } from "@/components/BookingForm";

export default async function QuotePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "quote" });
  const tp = await getTranslations({ locale, namespace: "pages.quote" });

  return (
    <>
      <PageHero
        eyebrow={tp("eyebrow")}
        title={tp("title")}
        subtitle={tp("subtitle")}
        image="/gallery/6.jpg"
        height="sm"
      />

      <section className="mx-auto grid max-w-[1400px] gap-12 px-6 py-20 lg:grid-cols-2 lg:px-10">
        <div>
          <Reveal>
            <ul className="space-y-3">
              {["1", "2", "3", "4"].map((n) => (
                <li key={n} className="flex items-start gap-3 text-white/85">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-[#f26b1d]" />
                  {t(`points.${n}`)}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="rounded-2xl border border-white/10 bg-[#1a1a1a] p-8">
            <BookingForm />
          </div>
        </Reveal>
      </section>
    </>
  );
}
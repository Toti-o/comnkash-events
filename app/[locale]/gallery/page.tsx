import { getTranslations, setRequestLocale } from "next-intl/server";
import { WorkGrid } from "@/components/WorkGrid";
import { PageHero } from "@/components/PageHero";

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "pages.gallery" });
  const tg = await getTranslations({ locale, namespace: "gallery" });

  return (
    <>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
        image="/gallery/4.jpg"
        height="md"
      />

      <section className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10">
        <WorkGrid />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="group aspect-video overflow-hidden rounded-2xl border border-white/10 bg-black"
            >
              <video
                src={`/gallery/video-${n}.mp4`}
                poster={`/gallery/${n}.jpg`}
                controls
                playsInline
                preload="metadata"
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
import { getTranslations, setRequestLocale } from "next-intl/server";
import { InventoryGrid } from "@/components/InventoryGrid";
import { PageHero } from "@/components/PageHero";

export default async function InventoryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "pages.inventory" });

  return (
    <>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
        image="/gallery/3.jpg"
        height="md"
      />

      <section className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10">
        <InventoryGrid />
      </section>
    </>
  );
}
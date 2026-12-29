"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/lib/navigation";

export function LanguageToggle() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const switchTo = (lang: "en" | "sw") => {
    if (lang === locale) return;
    localStorage.setItem("lang-chosen", lang);
    router.replace(pathname, { locale: lang });
  };

  return (
    <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.25em]">
      <button
        onClick={() => switchTo("en")}
        className={locale === "en" ? "text-[#f26b1d]" : "text-white/50 hover:text-white"}
      >
        EN
      </button>
      <span className="text-white/20">/</span>
      <button
        onClick={() => switchTo("sw")}
        className={locale === "sw" ? "text-[#f26b1d]" : "text-white/50 hover:text-white"}
      >
        SW
      </button>
    </div>
  );
}
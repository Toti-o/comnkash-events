"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import { Link, usePathname } from "@/lib/navigation";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { LanguageToggle } from "@/components/LanguageToggle";
import { Logo } from "@/components/Logo";

const navItems = [
  { href: "/", key: "home" },
  { href: "/services", key: "services" },
  { href: "/inventory", key: "inventory" },
  { href: "/gallery", key: "gallery" },
  { href: "/contact", key: "contact" },
] as const;

export function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#0f0f0f]/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-6 lg:px-10">
        <Link href="/" className="flex items-center gap-3">
          <Logo size="md" />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-[12px] font-bold uppercase tracking-[0.15em] transition-colors",
                  active ? "text-[#f26b1d]" : "text-white/60 hover:text-white"
                )}
              >
                {t(item.key)}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <LanguageToggle />
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-white/70 hover:text-white"
          >
            {site.phone}
          </a>
          <a
            href={site.whatsappAlt}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-white/50 hover:text-white"
          >
            {site.phoneAlt}
          </a>
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full bg-[#f26b1d] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#ff7a30]"
          >
            {t("book")}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-md p-2 text-white lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#0f0f0f] lg:hidden">
          <nav className="mx-auto flex max-w-[1400px] flex-col px-6 py-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/5 py-3 text-sm uppercase tracking-widest text-white/70 hover:text-white"
              >
                {t(item.key)}
              </Link>
            ))}
            <div className="mt-4 space-y-2">
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="block text-sm text-white/70 hover:text-white"
              >
                WhatsApp: {site.phone}
              </a>
              <a
                href={site.whatsappAlt}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="block text-sm text-white/50 hover:text-white"
              >
                WhatsApp: {site.phoneAlt}
              </a>
              <div className="flex items-center justify-between pt-3">
                <LanguageToggle />
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center rounded-full bg-[#f26b1d] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
                >
                  {t("book")}
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
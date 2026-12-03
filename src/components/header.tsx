"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "./icon";
import { ThemeToggle } from "./theme";
import { contacts, site } from "@/content/site";
import { otherLocale, type Locale } from "@/lib/i18n";

const links = [
  { label: "Email", href: contacts.email },
  { label: "LinkedIn", href: contacts.linkedin },
  { label: "Telegram", href: contacts.telegram },
  { label: "CV", href: contacts.cv },
];

export function Header({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const target = otherLocale(locale);
  const switchHref = pathname.replace(`/${locale}`, `/${target}`) || `/${target}`;
  const name = site.name[locale];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="intro-fade pointer-events-none sticky top-0 z-50 h-16 w-full md:h-20">
      <div
        data-scrolled={scrolled}
        className={[
          "pointer-events-auto mx-auto flex items-center justify-between bg-header backdrop-blur-xl",
          "transition-[max-width,padding,border-radius,transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          scrolled
            ? "max-w-[calc(100%-24px)] translate-y-2 rounded-[28px] px-4 py-2.5 shadow-[0_4px_16px_rgba(0,0,0,0.04)] md:max-w-[1120px] md:translate-y-3 md:px-6 md:py-3"
            : "max-w-full translate-y-0 rounded-none px-4 py-4 shadow-none md:px-[max(64px,calc((100%-1440px)/2+64px))] md:py-6",
        ].join(" ")}
      >
        <nav className="hidden items-center gap-4 text-base font-medium leading-5 text-fg md:flex">
          {links.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="hover:opacity-70">
              {link.label}
            </a>
          ))}
        </nav>

        <Link href={`/${locale}`} className="text-base font-semibold leading-5 text-fg md:text-lg md:leading-6">
          {name}
        </Link>

        <div className="flex items-center gap-2 md:w-[249px] md:justify-end md:gap-2.5">
          <ThemeToggle label={site.ui.theme[locale]} />
          <Link
            href={switchHref}
            className="flex h-8 min-w-8 items-center justify-center rounded-[18px] bg-control px-2 text-xs font-semibold uppercase text-fg transition-opacity hover:opacity-80"
          >
            {target}
          </Link>
          <button
            type="button"
            aria-label={site.ui.menu[locale]}
            onClick={() => setMenuOpen(true)}
            className="flex size-8 items-center justify-center text-fg md:hidden"
          >
            <Icon name="menu" size={20} />
          </button>
        </div>
      </div>

      {menuOpen && <MobileMenu locale={locale} onClose={() => setMenuOpen(false)} />}
    </header>
  );
}

function MobileMenu({ locale, onClose }: { locale: Locale; onClose: () => void }) {
  return (
    <div
      className="pointer-events-auto fixed inset-0 z-50 flex items-start justify-center px-4 pb-4 pt-[38px] md:hidden"
      style={{ background: "rgba(31,31,31,0.64)" }}
      onClick={onClose}
    >
      <div
        className="flex w-full flex-col gap-4 overflow-hidden rounded-[32px] bg-surface pb-4"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4">
          <span className="text-base font-semibold leading-5 text-fg">{site.name[locale]}</span>
          <button type="button" aria-label={site.ui.close[locale]} onClick={onClose} className="text-fg">
            <Icon name="xmark" size={24} />
          </button>
        </div>
        {[
          { label: "Email", href: contacts.email },
          { label: site.ui.connect[locale], href: contacts.telegram },
          { label: "LinkedIn", href: contacts.linkedin },
          { label: "Telegram", href: contacts.telegram },
          { label: "CV", href: contacts.cv },
        ].map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-fg"
          >
            {link.label}
            <Icon name="arrow-up-right" size={20} className="text-subtle" />
          </a>
        ))}
      </div>
    </div>
  );
}

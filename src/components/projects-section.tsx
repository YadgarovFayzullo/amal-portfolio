"use client";

import { useState } from "react";
import { ProjectCard, type CardLayout } from "./project-card";
import { cases, featuredCount } from "@/content/cases";
import { site } from "@/content/site";
import type { Case } from "@/content/types";
import type { Locale } from "@/lib/i18n";

type Row = { item: Case; layout: CardLayout }[];

/**
 * Раскладка сетки: первый проект во всю ширину, дальше ряды по два — узкая карточка и широкая,
 * стороны чередуются от ряда к ряду. Проект, которому не хватило пары, тоже встаёт во всю ширину.
 */
function toRows(items: Case[]): Row[] {
  const rows: Row[] = [];
  if (items.length === 0) return rows;
  rows.push([{ item: items[0], layout: "full" }]);
  let pair = 0;
  for (let i = 1; i < items.length; i += 2) {
    const first = items[i];
    const second = items[i + 1];
    if (!second) {
      rows.push([{ item: first, layout: "full" }]);
      break;
    }
    const wideFirst = pair % 2 === 1;
    rows.push([
      { item: first, layout: wideFirst ? "wide" : "narrow" },
      { item: second, layout: wideFirst ? "narrow" : "wide" },
    ]);
    pair += 1;
  }
  return rows;
}

export function ProjectsSection({ locale }: { locale: Locale }) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? cases : cases.slice(0, featuredCount);

  return (
    <section data-reveal className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-4 py-10 md:gap-10 md:px-16 md:py-16">
      <h2 className="text-center font-display text-[32px] leading-9 tracking-[-0.48px] text-fg md:text-[48px] md:leading-[52px]">
        {site.ui.projects[locale]}
      </h2>

      <div data-reveal className="flex flex-col gap-6 md:gap-8">
        {toRows(visible).map((row) =>
          row.length === 1 ? (
            <ProjectCard key={row[0].item.slug} item={row[0].item} locale={locale} layout="full" />
          ) : (
            <div key={row[0].item.slug} data-reveal className="flex flex-col gap-6 md:flex-row md:gap-4">
              {row.map(({ item, layout }) => (
                <ProjectCard key={item.slug} item={item} locale={locale} layout={layout} />
              ))}
            </div>
          ),
        )}
      </div>

      <button
        type="button"
        onClick={() => setExpanded((value) => !value)}
        className="w-full rounded-[26px] px-8 py-4 text-base font-semibold text-fg transition-colors hover:bg-surface"
      >
        {expanded ? site.ui.showLess[locale] : site.ui.showAll[locale]}
      </button>
    </section>
  );
}

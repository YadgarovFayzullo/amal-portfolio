import Link from "next/link";
import { Img } from "./img";
import { ProjectArt } from "./project-art";
import { site } from "@/content/site";
import type { Case } from "@/content/types";
import type { Locale } from "@/lib/i18n";

/**
 * Место карточки в сетке на десктопе: full — во всю ширину, narrow и wide — пара в одном ряду.
 * На телефоне все карточки одинаковые и идут в столбик.
 */
export type CardLayout = "full" | "narrow" | "wide";

/** Ширина холста обложки в пикселях макета. Высота у пары одна, поэтому ряд делится в этой же пропорции. */
export const ART_WIDTH = { narrow: 504, wide: 672 } as const;

const flex: Record<CardLayout, string> = {
  full: "",
  narrow: "md:min-w-0 md:flex-[504_1_0%]",
  wide: "md:min-w-0 md:flex-[672_1_0%]",
};

/**
 * Обложка-карточка: серая в покое, фирменный баннер из макета проявляется при наведении.
 * Ролик, если он есть, играет в нижнем слое, верхний повторяет его кадры (VideoMirror).
 */
function CardArt({ item, width, className = "" }: { item: Case; width?: number; className?: string }) {
  return (
    <div data-card-art className={`relative ${className}`}>
      <ProjectArt slug={item.slug} variant="card" tags={[]} tagLine={item.tags} width={width} live />
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
        <ProjectArt slug={item.slug} variant="hover" tags={[]} tagLine={item.tags} width={width} live />
      </div>
    </div>
  );
}

export function ProjectCard({
  item,
  locale,
  layout = "narrow",
}: {
  item: Case;
  locale: Locale;
  layout?: CardLayout;
}) {
  return (
    <Link
      href={`/${locale}/projects/${item.slug}`}
      data-cursor="view"
      className={`group flex flex-col gap-3 ${flex[layout]}`}
    >
      <div className="relative w-full overflow-hidden rounded-xl md:rounded-2xl">
        {layout === "narrow" ? (
          <CardArt item={item} />
        ) : (
          <>
            <CardArt item={item} className="md:hidden" />
            {layout === "wide" ? (
              <CardArt item={item} width={ART_WIDTH.wide} className="hidden md:block" />
            ) : (
              // Во всю ширину — фирменная обложка кейса.
              <div className="hidden md:block">
                <ProjectArt slug={item.slug} variant="hero" tags={[]} tagLine={item.tags} live />
              </div>
            )}
          </>
        )}
        {item.comingSoon && (
          <Img
            src="/img/home/soon.svg"
            alt={site.ui.comingSoon[locale]}
            className="pointer-events-none absolute right-0 top-0 size-16 md:size-20"
          />
        )}
      </div>

      <div className="flex w-full flex-col gap-1.5 px-1 text-left">
        {/* На широких экранах теги стоят на самой обложке под логотипом, здесь — только для узких. */}
        <p className="flex flex-wrap items-center gap-x-2 font-pixel text-xs uppercase leading-4 tracking-[0.04em] text-muted lg:hidden">
          {item.tags.map((tag, index) => (
            <span key={tag} className="flex items-center gap-x-2">
              {index > 0 && <span aria-hidden className="text-subtle">/</span>}
              {tag}
            </span>
          ))}
        </p>
        <p className="text-lg font-semibold leading-6 text-fg md:text-xl md:leading-7">{item.name}</p>
        <p className="max-w-[560px] text-base font-medium leading-5 text-muted">{item.subtitle[locale]}</p>
      </div>
    </Link>
  );
}

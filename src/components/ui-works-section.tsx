import Link from "next/link";
import { Img } from "./img";
import { LoopVideo } from "./loop-video";
import { site } from "@/content/site";
import { uiWorks, type UiWork } from "@/content/ui-works";
import type { Locale } from "@/lib/i18n";

/** Блок UI-работ на главной: карточки в одну линию, по две в ряд. */
export function UiWorksSection({ locale }: { locale: Locale }) {
  if (uiWorks.length === 0) return null;

  return (
    <section data-reveal className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-4 py-10 md:gap-10 md:px-16 md:py-16">
      <h2 className="text-center font-display text-[28px] leading-8 tracking-[-0.4px] text-fg md:text-[40px] md:leading-[44px]">
        {site.ui.uiWorks[locale]}
      </h2>

      {/* Единственная работа занимает всю ширину; на узком экране карточки идут друг под другом. */}
      <div data-reveal className={`grid gap-6 md:gap-4 ${uiWorks.length > 1 ? "lg:grid-cols-2" : ""}`}>
        {uiWorks.map((item) => (
          <FeatureCard key={item.slug} item={item} locale={locale} half={uiWorks.length > 1} />
        ))}
      </div>
    </section>
  );
}

/** Главный визуал работы: ролик, если он есть, иначе картинка. */
function Visual({ item, className }: { item: UiWork; className: string }) {
  if (item.video) return <LoopVideo src={item.video} poster={item.cover} className={className} />;
  return <Img src={item.cover} sizes="(min-width: 768px) 340px, 100vw" className={className} />;
}

/** Ярлыки. onLight — карточка со своим светлым фоном, цвета не зависят от темы. */
function Tags({ items, onLight }: { items: string[]; onLight?: boolean }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((tag) => (
        <span
          key={tag}
          className={`rounded-2xl px-2 py-1 text-xs font-semibold leading-4 ${onLight ? "bg-white/70 text-[#1f1f1f]" : "bg-bg text-fg"}`}
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

/**
 * Карточка работы: текст слева, визуал справа. half — карточка в половину ширины (две в ряд),
 * у неё визуал занимает долю ширины, а не фиксированные 340px.
 * Если у работы есть фон (backdrop), он растянут на всю карточку: под текстом лежит его зеркальная копия,
 * поэтому на стыке цвета совпадают, а край визуала растворяется маской.
 */
function FeatureCard({ item, locale, half }: { item: UiWork; locale: Locale; half?: boolean }) {
  const fill = item.backdropColor
    ? { backgroundColor: item.backdropColor }
    : item.backdrop
      ? { backgroundImage: `url(${item.backdrop})`, backgroundSize: "100% 100%" }
      : undefined;
  const ink = fill
    ? { title: "text-[#1f1f1f]", text: "text-[#1f1f1f]/65" }
    : { title: "text-fg", text: "text-secondary" };
  return (
    <Link
      href={`/${locale}/ui/${item.slug}`}
      data-cursor="view"
      className={`grid overflow-hidden rounded-xl bg-surface md:grid-cols-[1fr_minmax(0,340px)] md:rounded-2xl ${half ? "lg:grid-cols-[1fr_46%]" : ""}`}
    >
      <div className="relative order-2 md:order-1">
        {fill && (
          <div aria-hidden className="absolute inset-0 -scale-y-100 md:-scale-x-100 md:scale-y-100" style={fill} />
        )}
        <div className={`relative flex h-full flex-col justify-between gap-6 p-6 md:p-10 ${half ? "lg:p-6 xl:p-10" : ""}`}>
          <Tags items={item.tags} onLight={Boolean(fill)} />
          <div className="flex flex-col gap-3">
            <p
              className={`font-display text-[32px] leading-9 tracking-[-0.48px] md:text-[48px] md:leading-[48px] ${half ? "lg:text-[32px] lg:leading-9 xl:text-[44px] xl:leading-[46px]" : ""} ${ink.title}`}
            >
              {item.name[locale]}
            </p>
            <p
              className={`max-w-[360px] text-base font-medium leading-5 ${ink.text}`}
            >
              {item.subtitle[locale]}
            </p>
          </div>
        </div>
      </div>
      {fill ? (
        <div className="order-1 md:order-2" style={fill}>
          <Visual item={item} className="ui-feature-video block aspect-[4/5] w-full object-cover" />
        </div>
      ) : (
        <div className="order-1 p-3 md:order-2 md:p-4">
          <Visual item={item} className="aspect-[4/5] w-full rounded-lg object-cover md:rounded-xl" />
        </div>
      )}
    </Link>
  );
}

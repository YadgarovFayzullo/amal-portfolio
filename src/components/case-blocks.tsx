import { Img } from "./img";
import { LoopVideo } from "./loop-video";
import { Zoomable } from "./zoomable";
import type { Block, Shot } from "@/content/types";
import type { Locale } from "@/lib/i18n";

const surface = "rounded-[32px] bg-surface";

function Caption({ shot, locale }: { shot: Shot; locale: Locale }) {
  if (!shot.caption) return null;
  return (
    <p className="text-center text-xs font-medium leading-4 text-secondary">{shot.caption[locale]}</p>
  );
}

function Phones({
  items,
  locale,
  large,
  spread,
  bleed,
}: {
  items: Shot[];
  locale: Locale;
  large?: boolean;
  spread?: boolean;
  bleed?: boolean;
}) {
  return (
    <div
      className={`${surface} no-scrollbar w-full overflow-x-auto p-4 md:px-4 md:py-8 ${
        bleed ? "min-[1100px]:-mx-[120px] min-[1100px]:w-[calc(100%+240px)]" : ""
      }`}
    >
      <div className={`flex min-w-max gap-4 md:min-w-0 ${spread ? "md:justify-between" : "md:justify-center"}`}>
        {items.map((shot, index) => (
          <figure key={`${shot.src}-${index}`} className="flex flex-col items-center gap-2">
            <Img
              src={shot.src}
              sizes="190px"
              data-zoomable
              className={`aspect-[156/328] rounded-2xl object-cover ${
                bleed
                  ? "w-[136px] md:w-40 min-[1100px]:w-[188px] min-[1100px]:rounded-[20px]"
                  : large
                    ? "w-[136px] md:w-40"
                    : "w-[132px] md:w-[156px]"
              }`}
            />
            <Caption shot={shot} locale={locale} />
          </figure>
        ))}
      </div>
    </div>
  );
}

function Screens({ items, locale, bleed }: { items: Shot[]; locale: Locale; bleed?: boolean }) {
  return (
    <div
      className={`${surface} no-scrollbar w-full overflow-x-auto px-4 py-8 ${
        bleed ? "min-[1100px]:-mx-[120px] min-[1100px]:w-[calc(100%+240px)]" : ""
      }`}
    >
      <div className="flex min-w-max items-center gap-6 md:min-w-0">
        {items.map((shot, index) => (
          <figure key={`${shot.src}-${index}`} className="flex w-[220px] flex-col gap-4 md:w-auto md:flex-1">
            <Img src={shot.src} sizes="300px" data-zoomable className="h-[124px] w-full object-contain md:h-[173px]" />
            <Caption shot={shot} locale={locale} />
          </figure>
        ))}
      </div>
    </div>
  );
}

function Wide({ items, locale }: { items: Shot[]; locale: Locale }) {
  return (
    <div className={`${surface} flex w-full flex-col gap-4 p-4 md:flex-row md:items-start`}>
      {items.map((shot, index) => (
        <figure key={`${shot.src}-${index}`} className="flex flex-1 flex-col gap-4 px-2 py-6">
          <Img src={shot.src} sizes="(min-width: 768px) 380px, 100vw" data-zoomable className="aspect-[156/87] w-full rounded-lg object-cover" />
          <Caption shot={shot} locale={locale} />
        </figure>
      ))}
    </div>
  );
}

function Devices({
  items,
  locale,
}: {
  items: { desktop: string; mobile: string; caption?: Shot["caption"] }[];
  locale: Locale;
}) {
  return (
    <div className={`${surface} flex w-full flex-col items-center gap-8 p-6 md:flex-row md:justify-between md:p-8`}>
      {items.map((item, index) => (
        <figure key={`${item.desktop}-${index}`} className="flex w-full flex-col items-center gap-3 md:w-[350px]">
          <div className="art w-full">
            <div
              className="art-canvas relative w-full"
              style={{ ["--art-w" as string]: 349.5, aspectRatio: "349.5 / 216" }}
            >
              <Img
                src={item.desktop}
                sizes="340px"
                data-zoomable
                className="absolute left-0 top-0 object-cover"
                style={{ width: "calc(var(--u) * 332)", height: "calc(var(--u) * 216)" }}
              />
              <Img
                src={item.mobile}
                sizes="90px"
                data-zoomable
                className="absolute object-cover"
                style={{
                  left: "calc(var(--u) * 269.27)",
                  top: "calc(var(--u) * 34.14)",
                  width: "calc(var(--u) * 80.2)",
                  height: "calc(var(--u) * 168.2)",
                  borderRadius: "calc(var(--u) * 3.265)",
                }}
              />
            </div>
          </div>
          {item.caption && (
            <figcaption className="text-center text-xs font-medium leading-4 text-secondary">
              {item.caption[locale]}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}

const bleedWide = "min-[1100px]:-mx-[120px] min-[1100px]:w-[calc(100%+240px)]";

/** Скриншоты в кейсах — мокапы 1600×1040 с прозрачным фоном и пустым полем сверху, поэтому верхний отступ меньше нижнего. */
function Gallery({
  items,
  locale,
  lead,
  bleed,
}: {
  items: Shot[];
  locale: Locale;
  lead?: boolean;
  bleed?: boolean;
}) {
  const first = lead ? items[0] : undefined;
  const tiles = lead ? items.slice(1) : items;
  const cols =
    tiles.length === 1
      ? "grid-cols-1"
      : tiles.length === 2 || tiles.length === 4
        ? "grid-cols-2"
        : "grid-cols-2 md:grid-cols-3";
  const tileSizes = tiles.length === 1 ? "(min-width: 768px) 960px, 100vw" : "(min-width: 768px) 480px, 50vw";

  return (
    <div className={`flex w-full flex-col gap-3 ${bleed ? bleedWide : ""}`}>
      {first && (
        <figure className={`${surface} flex flex-col items-center gap-3 px-4 pb-6 pt-1 md:px-12 md:pb-8 md:pt-2`}>
          <Img src={first.src} sizes="(min-width: 768px) 960px, 100vw" data-zoomable className="aspect-[20/13] w-full object-contain" />
          <Caption shot={first} locale={locale} />
        </figure>
      )}
      {tiles.length > 0 && (
        <div className={`grid gap-3 ${cols}`}>
          {tiles.map((shot, index) => (
            <figure
              key={`${shot.src}-${index}`}
              className="flex flex-col gap-2 rounded-2xl bg-surface px-3 pb-4 pt-1 md:rounded-[24px] md:px-5 md:pb-5 md:pt-2"
            >
              <Img src={shot.src} sizes={tileSizes} data-zoomable className="aspect-[20/13] w-full object-contain" />
              <Caption shot={shot} locale={locale} />
            </figure>
          ))}
        </div>
      )}
    </div>
  );
}

const psLabels = {
  problem: { en: "Problem", ru: "Проблема" },
  solution: { en: "Solution", ru: "Решение" },
};

/** Картинки 4:5 с телефоном на фоне: три в ряд шире текста, одна или две — в ширину текста. */
function Shots({ items, locale }: { items: Shot[]; locale: Locale }) {
  const wide = items.length >= 3;
  const cols = items.length === 1 ? "sm:grid-cols-1" : wide ? "sm:grid-cols-3" : "sm:grid-cols-2";
  return (
    <div className={`grid w-full grid-cols-1 gap-3 ${cols} ${wide ? bleedWide : ""} ${items.length === 1 ? "mx-auto max-w-[420px]" : ""}`}>
      {items.map((shot, index) => (
        <figure key={`${shot.src}-${index}`} className="flex flex-col gap-2">
          <Img
            src={shot.src}
            sizes="(min-width: 640px) 420px, 100vw"
            data-zoomable
            className="aspect-[4/5] w-full rounded-2xl bg-surface object-cover md:rounded-[24px]"
          />
          <Caption shot={shot} locale={locale} />
        </figure>
      ))}
    </div>
  );
}

export function Blocks({ blocks, locale }: { blocks: Block[]; locale: Locale }) {
  return (
    <>
      {blocks.map((block, index) => (
        <BlockView key={index} block={block} locale={locale} />
      ))}
    </>
  );
}

function BlockView({ block, locale }: { block: Block; locale: Locale }) {
  switch (block.type) {
    case "p":
      return (
        <p
          className={`text-base leading-5 text-fg ${block.medium ? "font-medium" : "font-normal"}`}
        >
          {block.label && <span className="font-semibold">{block.label[locale]} </span>}
          {block.text[locale]}
          {block.link && (
            <a
              href={block.link.href}
              target="_blank"
              rel="noreferrer"
              className="font-medium underline underline-offset-2"
            >
              {block.link.text[locale]}
            </a>
          )}
        </p>
      );

    case "lines":
      return (
        <div className={`text-base leading-5 text-fg ${block.medium ? "font-medium" : "font-normal"}`}>
          {block.items.map((line, index) => (
            <p key={index} className="whitespace-pre-line">
              {line[locale]}
            </p>
          ))}
        </div>
      );

    case "subtitle":
      return <h3 className="text-xl font-semibold leading-[26px] text-fg">{block.text[locale]}</h3>;

    case "kicker":
      return (
        <p className={`text-lg leading-6 text-fg ${block.medium ? "font-medium" : "font-semibold"}`}>
          {block.text[locale]}
        </p>
      );

    case "list":
      return (
        <div className="flex flex-col gap-2 text-base leading-5 text-fg">
          {block.intro && <p>{block.intro[locale]}</p>}
          <ol className="list-decimal space-y-1 pl-6">
            {block.items.map((item, index) => (
              <li key={index}>{item[locale]}</li>
            ))}
          </ol>
        </div>
      );

    case "cards": {
      const cols =
        block.cols === 3 ? "md:grid-cols-3" : block.cols === 2 ? "md:grid-cols-2" : "grid-cols-1";
      return (
        <div className={`grid grid-cols-1 gap-3 ${cols}`}>
          {block.items.map((card, index) => (
            <article key={index} className="flex flex-col gap-4 rounded-2xl bg-surface p-6 md:p-8">
              {card.icon && <Img src={card.icon} className="size-6 dark:invert" />}
              {card.num && (
                <span className="flex w-7 items-center justify-center rounded-lg bg-white p-1 font-pixel text-base leading-5 text-[#383838]">
                  {card.num}
                </span>
              )}
              {card.title && (
                <p className="text-base font-medium leading-5 text-fg-strong">{card.title[locale]}</p>
              )}
              {card.text && (
                <p className="text-base font-medium leading-5 text-fg-strong">{card.text[locale]}</p>
              )}
              {card.list && (
                <ol className="list-decimal space-y-1 pl-5 text-sm font-medium leading-5 text-fg-strong">
                  {card.list.map((item, itemIndex) => (
                    <li key={itemIndex}>{item[locale]}</li>
                  ))}
                </ol>
              )}
            </article>
          ))}
        </div>
      );
    }

    case "screens":
      return <Screens items={block.items} locale={locale} bleed={block.bleed} />;

    case "phones":
      return (
        <Phones
          items={block.items}
          locale={locale}
          large={block.large}
          spread={block.spread}
          bleed={block.bleed}
        />
      );

    case "wide":
      return <Wide items={block.items} locale={locale} />;

    case "devices":
      return <Devices items={block.items} locale={locale} />;

    case "image":
      return (
        <figure className="flex w-full flex-col gap-2">
          {block.label && (
            <figcaption
              className={
                block.labelSize === "sm"
                  ? "text-sm font-medium leading-5 text-muted"
                  : "text-base font-medium leading-5 text-secondary"
              }
            >
              {block.label[locale]}
            </figcaption>
          )}
          <Zoomable
            src={block.src}
            full={block.full}
            ratio={block.ratio}
            label={block.label?.[locale]}
            className={
              block.framed === "rounded"
                ? "rounded-xl border border-line"
                : block.framed === "soft"
                  ? "rounded-[5px] border border-line"
                  : ""
            }
          />
        </figure>
      );

    case "flow":
      return (
        <div className={`${surface} flex w-full flex-col items-center gap-4 px-4 py-4`}>
          <p className="text-xs font-medium leading-4 text-tertiary">{block.label[locale]}</p>
          <div className="w-full max-w-[534px]">
            <Zoomable
              src={block.src}
              full={block.full}
              ratio="534 / 483"
              label={block.label[locale]}
              className="rounded-xl border border-line"
            />
          </div>
        </div>
      );

    case "facts": {
      // Плитки всегда занимают всю ширину: две — пополам, как карточки рядом, три — на трети, от четырёх — по четыре в ряд.
      const count = block.items.length;
      const cols = count >= 4 ? "md:grid-cols-4" : count === 3 ? "md:grid-cols-3" : "";
      const pad = count >= 4 ? "md:p-6" : "md:p-8";
      return (
        <dl className={`grid gap-3 ${count === 1 ? "" : "grid-cols-2"} ${cols}`}>
          {block.items.map((fact, index) => (
            <div key={index} className={`flex flex-col gap-2 rounded-2xl bg-surface p-5 ${pad}`}>
              <dt className="order-2 text-sm font-medium leading-5 text-secondary">{fact.label[locale]}</dt>
              <dd className="font-pixel text-[40px] leading-10 tracking-[-0.64px] text-fg-strong">
                {fact.value[locale]}
              </dd>
            </div>
          ))}
        </dl>
      );
    }

    case "ps":
      return (
        <div className="grid gap-3 md:grid-cols-2">
          <div className="flex flex-col gap-3 rounded-2xl bg-surface p-6">
            <span className="self-start rounded-lg bg-bg px-2 py-0.5 text-xs font-semibold uppercase leading-5 tracking-[0.4px] text-secondary">
              {psLabels.problem[locale]}
            </span>
            <p className="text-base font-medium leading-5 text-fg">{block.problem[locale]}</p>
          </div>
          <div className="flex flex-col gap-3 rounded-2xl bg-tint/50 p-6 dark:bg-tint/30">
            <span className="self-start rounded-lg bg-accent-soft px-2 py-0.5 text-xs font-semibold uppercase leading-5 tracking-[0.4px] text-[#21201c] dark:text-white">
              {psLabels.solution[locale]}
            </span>
            <p className="text-base font-medium leading-5 text-fg">{block.solution[locale]}</p>
          </div>
        </div>
      );

    case "gallery":
      return <Gallery items={block.items} locale={locale} lead={block.lead} bleed={block.bleed} />;

    case "shots":
      return <Shots items={block.items} locale={locale} />;

    case "callout":
      return (
        <div className="flex flex-col rounded-2xl bg-surface p-6 text-base font-medium leading-5 text-fg md:p-8">
          {block.lines.map((line, index) => (
            <p key={index}>{line[locale]}</p>
          ))}
        </div>
      );

    case "quote":
      return (
        <div className="flex gap-4 rounded-2xl bg-surface p-6 md:p-8">
          <span className="w-1 shrink-0 rounded-l-lg bg-tint" />
          <div className="flex flex-col gap-4 py-1">
            <p className="text-sm font-semibold leading-5 text-secondary">{block.title[locale]}</p>
            {block.paragraphs.map((paragraph, index) => (
              <p key={index} className="whitespace-pre-line text-base font-medium leading-5 text-fg">
                {paragraph[locale]}
              </p>
            ))}
          </div>
        </div>
      );

    case "link":
      return (
        <a
          href={block.href}
          target="_blank"
          rel="noreferrer"
          className="text-base font-medium leading-5 text-fg underline underline-offset-2"
        >
          {block.text[locale]}
        </a>
      );

    case "logoLine":
      return (
        <div className="flex items-center gap-3">
          <p className="text-base leading-5 text-fg">{block.text[locale]}</p>
          <Img src={block.logo} className="size-9 object-cover" />
        </div>
      );

    case "video":
      return (
        <figure className={`flex flex-col gap-2 ${block.wide ? bleedWide : ""}`}>
          {block.label && (
            <figcaption className="text-sm font-medium leading-5 text-muted">{block.label[locale]}</figcaption>
          )}
          <LoopVideo
            src={block.src}
            poster={block.poster}
            className={`w-full ${block.backdrop ? "aspect-[4/5] object-contain md:aspect-(--ratio)" : "aspect-(--ratio) object-cover"} ${block.wide ? "rounded-xl md:rounded-2xl" : "rounded-[32px]"} ${
              block.bordered ? "border border-line-strong" : "bg-surface"
            }`}
            style={{ ["--ratio" as string]: block.ratio, backgroundColor: block.backdrop }}
          />
        </figure>
      );

    case "group":
      return (
        <div className="flex w-full flex-col gap-4">
          <Blocks blocks={block.blocks} locale={locale} />
        </div>
      );

    default:
      return null;
  }
}

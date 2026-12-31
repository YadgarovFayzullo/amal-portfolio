import { Art, Piece, Tags, u } from "./art";
import { Img } from "./img";
import { LoopVideo, VideoMirror } from "./loop-video";
import { PhoneFilm, type Pan } from "./phone-film";
import type { CaseSlug } from "@/content/types";

/**
 * Обложки проектов из макета. Каждая рисуется дважды:
 * в размерах карточки (504×400) и широкой обложки кейса (1200×460).
 * Карточку можно растянуть по ширине (width): логотип остаётся в углу, а экраны сдвигаются к центру.
 */

const OVERLAY = { mixBlendMode: "overlay" } as const;

function ThemedImg({
  light,
  dark,
  ...rest
}: { light: string; dark: string } & Omit<Parameters<typeof Piece>[0], "src">) {
  return (
    <>
      <Piece src={light} {...rest} className={`${rest.className ?? ""} dark:hidden`} />
      <Piece src={dark} {...rest} className={`${rest.className ?? ""} hidden dark:block`} />
    </>
  );
}

function Label({
  children,
  x,
  y,
  size,
  color,
  className = "",
}: {
  children: React.ReactNode;
  x: number;
  y: number;
  size: number;
  color?: string;
  className?: string;
}) {
  return (
    <span
      className={`absolute whitespace-nowrap ${className}`}
      style={{ left: u(x), top: u(y), fontSize: u(size), lineHeight: u(size * 1.25), color }}
    >
      {children}
    </span>
  );
}

/** card — карточка на главной, hover — её состояние при наведении, hero — обложка кейса. */
type Variant = "card" | "hover" | "hero";
type ArtProps = {
  variant: Variant;
  tags: string[];
  tagLine?: string[];
  width?: number;
  /** На экране устройства играет ролик, если он есть у проекта. */
  live?: boolean;
  /** Обложка на первом экране: постер ролика нужен сразу. */
  eager?: boolean;
};

/** Цвет строки тегов: themed — по теме сайта (серая карточка), dark и light — для фирменного фона. */
type Tone = "themed" | "dark" | "light";
const toneColor: Record<Tone, string | undefined> = {
  themed: undefined,
  dark: "rgba(22, 23, 26, 0.62)",
  light: "rgba(255, 255, 255, 0.88)",
};

/**
 * Строка тегов под логотипом («FoodTech / ERP / B2B»). Рисуется только на карточках главной (tagLine)
 * и только на широких экранах: на узких обложка слишком мала, там теги остаются под карточкой.
 */
function TagLine({ items, x, y, tone, big }: { items?: string[]; x: number; y: number; tone: Tone; big?: boolean }) {
  if (!items?.length) return null;
  const size = big ? 13 : 11;
  return (
    <p
      className={`absolute hidden items-center whitespace-nowrap font-pixel uppercase tracking-[0.04em] lg:flex ${tone === "themed" ? "text-muted" : ""}`}
      style={{
        left: u(x),
        top: u(y),
        gap: u(big ? 8 : 6),
        fontSize: `max(${u(size)}, 9px)`,
        lineHeight: `max(${u(size + 3)}, 12px)`,
        color: toneColor[tone],
      }}
    >
      {items.map((tag, index) => (
        <span key={tag} className="flex items-center" style={{ gap: u(big ? 8 : 6) }}>
          {index > 0 && (
            <span aria-hidden className="opacity-50">
              /
            </span>
          )}
          {tag}
        </span>
      ))}
    </p>
  );
}

/** Ширина карточки в макете; координаты экранов на карточках заданы для неё. */
const CARD_W = 504;

/** Размеры холста. dx — на сколько сдвинуть экраны, чтобы они остались по центру растянутой карточки. */
function geo(variant: Variant, width = CARD_W) {
  if (variant === "hero") return { w: 1200, h: 460, pad: 32, dx: 0 };
  return { w: width, h: 400, pad: 16, dx: (width - CARD_W) / 2 };
}

function MaryArt({ variant, tags, tagLine, width, live, eager }: ArtProps) {
  const g = geo(variant, width);
  const hero = variant === "hero";
  const hover = variant === "hover";
  const card = !hero;
  const brand = hero || hover;
  const mac = {
    x: card ? (g.w - 411) / 2 : g.w - 659,
    y: card ? (g.h - 273) / 2 : 37,
    w: card ? 411 : 659,
    h: card ? 273 : 427,
  };
  return (
    <Art width={g.w} height={g.h} className={brand ? "" : "bg-surface"}>
      {brand && (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(${hero ? "168.96deg" : "158deg"}, #ff4800 14.14%, #ff9850 85.84%)`,
          }}
        />
      )}
      <Piece
        src={card ? "/img/home/mary-bg.svg" : "/img/mary-ai/ece5b.svg"}
        x={card ? (g.w - 516) / 2 - 22 : (g.w - 692) / 2 - 37}
        y={card ? (g.h - 512) / 2 - 21 : (g.h - 686) / 2}
        w={card ? 516 : 692}
        h={card ? 512 : 686}
        style={OVERLAY}
      />
      <Piece src="/img/home/mary-screen.webp" contain {...mac} />
      {live && <MacbookVideo src="/video/mary-ai.mp4" poster="/img/mary-ai/film-poster.webp" full mirror={hover} eager={eager} {...mac} />}
      <div className="absolute left-0 top-0 flex items-center" style={{ padding: u(g.pad), gap: u(card ? 8 : 12) }}>
        <Img
          src={hero ? "/img/mary-ai/fe5bf.svg" : hover ? "/img/mary-ai/logo-white.svg" : "/img/home/mary-mark.svg"}
          style={{ width: u(card ? 27 : 38), height: u(card ? 27 : 38) }}
        />
        <span
          className="font-poppins font-semibold"
          style={{ fontSize: u(card ? 15 : 20.9), color: brand ? "#fff" : "#ff4800" }}
        >
          Mary Ai
        </span>
      </div>
      <TagLine items={tagLine} x={g.pad} y={hero ? 84 : 53} tone={brand ? "light" : "themed"} big={hero} />
      <Tags items={tags} pad={g.pad} />
    </Art>
  );
}

/**
 * Крупный телефон у правого края, как на обложке Uzum Bank. Он выше обложки,
 * поэтому по ходу ролика сдвигается на shift. center — ось телефона, по ней же стоит знак на фоне.
 */
function rightPhone(g: { w: number; h: number }, card: boolean) {
  const w = card ? 240 : 290;
  const y = card ? 28 : 32;
  const center = g.w - (card ? 168 : 228);
  return { center, phone: { x: center - w / 2, y, w, shift: (w * 1308) / 640 + y * 2 - g.h } };
}

/** Ролик Finarum: вниз к «Создать лечение» и счёту, вверх к способам оплаты, вниз к «Подтвердить», вверх к началу. */
const FINARUM_PAN: Pan = [[0, 0], [1.1, 0], [2, 1], [7.5, 1], [8.4, 0], [10.6, 0], [11.4, 1], [13.4, 1], [14.3, 0], [16, 0]];

function FinarumArt({ variant, tags, tagLine, width, live, eager }: ArtProps) {
  const g = geo(variant, width);
  const hero = variant === "hero";
  const hover = variant === "hover";
  const card = !hero;
  const { center, phone } = rightPhone(g, card);
  return (
    <Art width={g.w} height={g.h} className={hover ? "bg-[#e8f3ff]" : card ? "bg-surface" : "bg-bg"}>
      {hero && (
        <>
          <div className="absolute inset-0" style={{ background: "rgba(27,132,255,0.1)" }} />
          <Piece src="/img/finarum/05a21.svg" x={center - 376} y={-114} w={752} h={752} style={OVERLAY} />
        </>
      )}
      {hover && (
        <Piece src="/img/finarum/watermark.svg" x={center - 215} y={-22} w={430} h={430} style={OVERLAY} />
      )}
      <PhoneFilm
        frame="/img/finarum/phone-frame.webp"
        src="/video/finarum-cover.mp4"
        poster="/img/finarum/film-poster.webp"
        live={live}
        mirror={hover}
        eager={eager}
        {...phone}
        pan={FINARUM_PAN}
      />
      <div
        className="absolute left-0 top-0 flex items-center"
        style={{ padding: u(g.pad + (card ? 4.5 : 6)), gap: u(card ? 9 : 12) }}
      >
        <Img
          src="/img/home/finarum-mark.svg"
          style={{ width: u(card ? 27 : 36), height: u(card ? 27 : 36) }}
        />
        <Img
          src={card ? "/img/home/finarum-word.svg" : "/img/finarum/487bc.svg"}
          className={hover ? "" : "dark:hidden"}
          style={{ width: u(card ? 90 : 120), height: u(card ? 18 : 24) }}
        />
        <Img
          src={card ? "/img/home/finarum-word-dark.svg" : "/img/finarum/487bc.svg"}
          className={hover ? "hidden" : "hidden dark:block"}
          style={{ width: u(card ? 90 : 120), height: u(card ? 18 : 24) }}
        />
      </div>
      <TagLine
        items={tagLine}
        x={g.pad + (card ? 4.5 : 6)}
        y={hero ? 88 : 57}
        tone={hover ? "dark" : "themed"}
        big={hero}
      />
      <Tags items={tags} pad={g.pad} />
    </Art>
  );
}

function IpotekaArt({ variant, tags, tagLine, width }: ArtProps) {
  const g = geo(variant, width);
  const hover = variant === "hover";
  const card = variant === "card";
  if (!card && !hover) {
    return (
      <Art width={g.w} height={g.h} className="bg-[#48992a]">
        <Piece src="/img/ipoteka/0b7f2.svg" x={544} y={-113} w={656} h={666} />
        <Piece src="/img/ipoteka/0d1ff.svg" x={g.pad} y={g.pad} w={172.917} h={36.836} />
        <TagLine items={tagLine} x={g.pad} y={82} tone="light" big />
        <Tags items={tags} pad={g.pad} />
      </Art>
    );
  }
  return (
    <Art width={g.w} height={g.h} className={hover ? "bg-[#48992a]" : "bg-surface"}>
      {hover && <Piece src="/img/ipoteka/watermark.svg" contain x={87 + g.dx} y={-13} w={420} h={427} />}
      {hover ? (
        <Piece src="/img/ipoteka/logo-white.svg" contain x={16} y={16} w={170} h={36} />
      ) : (
        <ThemedImg
          light="/img/home/ipoteka-logo.svg"
          dark="/img/home/ipoteka-logo-dark.svg"
          x={16}
          y={16}
          w={170}
          h={36}
        />
      )}
      <div
        className="absolute flex flex-col items-center justify-center bg-glass backdrop-blur-[10px]"
        style={{
          left: u((g.w - 140) / 2),
          top: u((400 - 140) / 2),
          width: u(140),
          height: u(140),
          borderRadius: u(32),
          gap: u(16),
        }}
      >
        {hover ? (
          <Img src="/img/ipoteka/lock-white.svg" style={{ width: u(32), height: u(32) }} />
        ) : (
          <>
            <Img src="/img/home/lock.svg" className="dark:hidden" style={{ width: u(32), height: u(32) }} />
            <Img
              src="/img/home/lock-dark.svg"
              className="hidden dark:block"
              style={{ width: u(32), height: u(32) }}
            />
          </>
        )}
        <span
          className={`font-display ${hover ? "text-white" : "text-fg"}`}
          style={{ fontSize: u(32), lineHeight: u(36) }}
        >
          NDA
        </span>
      </div>
      <TagLine items={tagLine} x={16} y={62} tone={hover ? "light" : "themed"} />
      <Tags items={tags} pad={g.pad} />
    </Art>
  );
}

function HammersmithArt({ variant, tags, tagLine, width }: ArtProps) {
  const g = geo(variant, width);
  const hero = variant === "hero";
  const hover = variant === "hover";
  const card = variant === "card";
  return (
    // Карточка на главной серая, фирменный розовый — только при наведении и на обложке кейса.
    <Art width={g.w} height={g.h} className={card ? "bg-surface" : "bg-[#d79f9b]"}>
      {hero && (
        <Piece
          src="/img/hammersmith/825dd.svg"
          x={451}
          y={-18}
          w={511}
          h={496}
          className="-scale-y-100 opacity-12"
          style={OVERLAY}
        />
      )}
      {hover && (
        <Piece
          src="/img/hammersmith/watermark.svg"
          x={504 - 92 - 412.5 + g.dx}
          y={0}
          w={412.5}
          h={400}
          className="-scale-y-100 opacity-12"
          style={OVERLAY}
        />
      )}
      {/* Ноутбук с дашбордом (выбранный клиентом 3-й вариант). */}
      <Piece
        src="/img/hammersmith/a8de7.webp"
        contain
        x={hero ? 565.85 : 52 + g.dx}
        y={hero ? 38 : 71}
        w={hero ? 654.264 : 400}
        h={hero ? 422 : 258}
      />
      <Piece
        src={hover ? "/img/hammersmith/logo-hover.svg" : "/img/hammersmith/9a93a.svg"}
        contain
        x={g.pad}
        y={g.pad}
        w={hero ? 303 : 194.75}
        h={hero ? 49.787 : 32}
        className={card ? "dark:hidden" : ""}
      />
      {card && (
        // В тёмной теме бордовый логотип не читается на сером — красим его в цвет текста через маску.
        <span
          className="icon absolute hidden text-fg dark:block"
          style={{
            ["--icon" as string]: "url(/img/hammersmith/9a93a.svg)",
            left: u(g.pad),
            top: u(g.pad),
            width: u(194.75),
            height: u(32),
          }}
        />
      )}
      <TagLine items={tagLine} x={g.pad} y={hero ? 96 : 56} tone={card ? "themed" : "dark"} big={hero} />
      <Tags items={tags} pad={g.pad} />
    </Art>
  );
}

/** Ролик QRtifact: вниз к «Scan», к рамке сканера, вниз к плееру, вверх «назад», вниз к «Saved», вверх к списку, вниз к «Home». */
const QRTIFACT_PAN: Pan = [
  [0, 0], [0.3, 0], [1, 1], [1.4, 1], [2.2, 0.45], [3.9, 0.45], [5, 1], [8.2, 1], [9, 0],
  [9.7, 0], [10.5, 1], [10.9, 1], [11.8, 0], [13.4, 0], [14.2, 1], [14.8, 1], [15.7, 0], [16, 0],
];

function QrtifactArt({ variant, tags, tagLine, width, live, eager }: ArtProps) {
  const g = geo(variant, width);
  const hero = variant === "hero";
  const hover = variant === "hover";
  const card = !hero;
  const { center, phone } = rightPhone(g, card);
  return (
    <Art width={g.w} height={g.h} className={hover || hero ? "bg-[#f9e1e1]" : "bg-surface"}>
      {hero && <Piece src="/img/qrtifact/11f21.svg" x={center - 231} y={-3} w={463} h={463} />}
      {hover && <Piece src="/img/qrtifact/watermark.svg" x={center - 219} y={-3} w={438} h={438} />}
      <PhoneFilm
        frame="/img/qrtifact/phone-frame.webp"
        src="/video/qrtifact-cover.mp4"
        poster="/img/qrtifact/film-poster.webp"
        live={live}
        mirror={hover}
        eager={eager}
        {...phone}
        pan={QRTIFACT_PAN}
      />
      <Piece
        src="/img/qrtifact/logo.svg"
        contain
        x={g.pad}
        y={g.pad}
        w={card ? 99 : 132}
        h={card ? 24 : 32}
        className={card && !hover ? "dark:invert" : ""}
      />
      <TagLine items={tagLine} x={g.pad} y={hero ? 76 : 48} tone={hover || hero ? "dark" : "themed"} big={hero} />
      <Tags items={tags} pad={g.pad} />
    </Art>
  );
}

function UzumArt({ variant, tags, tagLine, width }: ArtProps) {
  const g = geo(variant, width);
  const hero = variant === "hero";
  const hover = variant === "hover";
  const card = !hero;
  return (
    <Art width={g.w} height={g.h} className={hover ? "bg-[#e2ccff]" : card ? "bg-surface" : ""}>
      {hero && (
        <>
          <div className="absolute inset-0" style={{ background: "rgba(112,0,255,0.2)" }} />
          <div
            className="absolute overflow-hidden opacity-10"
            style={{ left: u(583), top: u(-46), width: u(606), height: u(596.677), ...OVERLAY }}
          >
            <Img
              src="/img/uzum-bank/6a852.webp"
              className="absolute left-0 top-0 h-full max-w-none"
              style={{ width: "315.77%" }}
            />
          </div>
        </>
      )}
      <Piece
        src={card ? "/img/home/uzum-logo.webp" : "/img/uzum-bank/6a852.webp"}
        contain
        x={g.pad}
        y={g.pad}
        w={card ? 103 : 205}
        h={card ? 32 : 64}
      />
      <Piece
        src="/img/uzum-bank/93c15.webp"
        x={card ? 119.03 + g.dx : 488}
        y={card ? 68 : 13}
        w={card ? 149.657 : 234.27}
        h={card ? 314.281 : 491.967}
        radius={card ? 12.776 : 20}
      />
      <Piece
        src="/img/uzum-bank/8769c.webp"
        x={card ? 273.17 + g.dx : 726}
        y={card ? 68 : 13}
        w={card ? 153.721 : 234.273}
        h={card ? 314.214 : 478.866}
      />
      <Piece
        src="/img/uzum-bank/fb2a9.webp"
        x={card ? 317.93 + g.dx : 865}
        y={card ? 138.22 : 120}
        w={card ? 208.5 : 317.756}
        h={card ? 173.835 : 264.926}
      />
      <TagLine items={tagLine} x={g.pad} y={hero ? 108 : 52} tone={hover ? "dark" : "themed"} big={hero} />
      <Tags items={tags} pad={g.pad} />
    </Art>
  );
}

function RemoutlyArt({ variant, tags, tagLine, width }: ArtProps) {
  const g = geo(variant, width);
  const hero = variant === "hero";
  const hover = variant === "hover";
  const card = !hero;
  const shots = ["/img/remoutly/cc3d8.webp", "/img/remoutly/16984.webp", "/img/remoutly/1e34f.webp"];
  return (
    <Art width={g.w} height={g.h} className={hover || hero ? "bg-[#dcf99c]" : "bg-surface"}>
      {hero && (
        <div
          className="absolute bg-white opacity-20"
          style={{
            left: u((1200 - 542.109) / 2),
            top: u((460 - 542.109) / 2),
            width: u(542.109),
            height: u(542.109),
            borderRadius: u(135.527),
            ...OVERLAY,
          }}
        />
      )}
      {shots.map((src, i) => (
        <Piece
          key={src}
          src={src}
          x={card ? 77 + i * 139.628 + g.dx : 486.7 + i * 226.428}
          y={card ? 65 : 76}
          w={card ? 135.628 : 205.428}
          h={card ? 284.442 : 430.829}
          radius={card ? 13.893 : 21.043}
        />
      ))}
      {card ? (
        <div className="absolute left-0 top-0 flex items-center" style={{ padding: u(16), gap: u(10.667) }}>
          <Img src="/img/remoutly/rem-small.svg" style={{ width: u(32), height: u(32) }} />
          <Img src="/img/remoutly/wordmark.svg" style={{ width: u(117.333), height: u(24.033) }} />
        </div>
      ) : (
        <Piece src="/img/remoutly/logo.svg" contain x={32} y={32} w={233} h={48} />
      )}
      <TagLine items={tagLine} x={g.pad} y={hero ? 92 : 54} tone={hover || hero ? "dark" : "themed"} big={hero} />
      <Tags items={tags} pad={g.pad} />
    </Art>
  );
}

/**
 * Ролик на экране мокапа macbook.webp (1600×1040, экран 187…1412 × 122…918).
 * Видео 16:10 чуть ниже экрана: сверху остаётся полоса под чёлку, как строка меню в macOS.
 * Если ролик снят сразу под экран вместе с чёлкой (full), он занимает его целиком.
 */
function MacbookVideo({
  src,
  poster,
  full,
  mirror,
  eager,
  x,
  y,
  w,
  h,
}: {
  src: string;
  poster: string;
  full?: boolean;
  mirror?: boolean;
  eager?: boolean;
  x: number;
  y: number;
  w: number;
  h: number;
}) {
  const k = Math.min(w / 1600, h / 1040);
  const left = x + (w - 1600 * k) / 2;
  const top = y + (h - 1040 * k) / 2;
  const screen = `absolute inset-x-0 bottom-0 block w-full object-cover ${full ? "h-full" : "aspect-[8/5]"}`;
  return (
    <div
      className={`absolute overflow-hidden ${full ? "bg-[#f7f7f7]" : "bg-[#18181a]"}`}
      style={{
        left: u(left + 186 * k),
        top: u(top + 121 * k),
        width: u(1227 * k),
        height: u(798 * k),
        borderRadius: `${u(16 * k)} ${u(16 * k)} 0 0`,
      }}
    >
      {!full && (
        <span
          aria-hidden
          className="absolute top-0 bg-black"
          style={{ left: u(539 * k), width: u(149 * k), height: u(27 * k), borderRadius: `0 0 ${u(9 * k)} ${u(9 * k)}` }}
        />
      )}
      {mirror ? (
        <VideoMirror poster={poster} className={screen} />
      ) : (
        <LoopVideo src={src} poster={poster} className={screen} eager={eager} />
      )}
    </div>
  );
}

function DocMaxxingArt({ variant, tags, tagLine, width, live, eager }: ArtProps) {
  const g = geo(variant, width);
  const hero = variant === "hero";
  const hover = variant === "hover";
  const card = !hero;
  const brand = hero || hover;
  const mac = {
    x: card ? (g.w - 411) / 2 : g.w - 659,
    y: card ? (g.h - 273) / 2 : 37,
    w: card ? 411 : 659,
    h: card ? 273 : 427,
  };
  return (
    <Art width={g.w} height={g.h} className={brand ? "" : "bg-surface"}>
      {/* При наведении и на обложке кейса — светлый градиентный фон из макета; размытые пятна можно растягивать. */}
      {brand && (
        <Piece src="/img/docmaxxing/hover-bg.webp" x={0} y={0} w={g.w} h={g.h} style={{ objectFit: "fill" }} />
      )}
      {/* Новый дашборд в мокапе MacBook — размеры и позиции как у Mary Ai. */}
      <Piece src="/img/docmaxxing/macbook.webp" contain {...mac} />
      {live && (
        <MacbookVideo src="/video/docmaxxing-detector.mp4" poster="/img/docmaxxing/detector-poster.webp" mirror={hover} eager={eager} {...mac} />
      )}
      <div className="absolute left-0 top-0 flex items-center" style={{ padding: u(g.pad), gap: u(card ? 8 : 12) }}>
        <Img
          src="/img/docmaxxing/mark.webp"
          style={{
            width: u(card ? 28 : 40),
            height: u(card ? 28 : 40),
            borderRadius: u(card ? 7 : 10),
          }}
        />
        {/* Надпись — PNG с прозрачным фоном, красим маской: тёмная на светлом градиенте, цвет текста на сером. */}
        <span
          className={`icon ${brand ? "text-[#16171a]" : "text-fg"}`}
          style={{
            ["--icon" as string]: "url(/img/docmaxxing/wordmark.png)",
            width: u((card ? 16 : 22) * (733 / 96)),
            height: u(card ? 16 : 22),
          }}
        />
      </div>
      <TagLine items={tagLine} x={g.pad} y={hero ? 86 : 54} tone={brand ? "dark" : "themed"} big={hero} />
      <Tags items={tags} pad={g.pad} />
    </Art>
  );
}

const arts: Record<CaseSlug, (props: ArtProps) => React.ReactElement> = {
  docmaxxing: DocMaxxingArt,
  "mary-ai": MaryArt,
  finarum: FinarumArt,
  "ipoteka-bank": IpotekaArt,
  hammersmith: HammersmithArt,
  qrtifact: QrtifactArt,
  "uzum-bank": UzumArt,
  remoutly: RemoutlyArt,
};

export function ProjectArt({
  slug,
  variant,
  tags,
  tagLine,
  width,
  live,
  eager,
}: {
  slug: CaseSlug;
  variant: Variant;
  tags: string[];
  /** Теги строкой под логотипом — для карточек на главной. */
  tagLine?: string[];
  /** Ширина холста карточки в пикселях макета, если карточка шире стандартной (504). */
  width?: number;
  live?: boolean;
  /** Обложка на первом экране. */
  eager?: boolean;
}) {
  const Component = arts[slug];
  return <Component variant={variant} tags={tags} tagLine={tagLine} width={width} live={live} eager={eager} />;
}

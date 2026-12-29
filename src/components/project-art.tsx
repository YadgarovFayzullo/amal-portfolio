import { Art, Piece, Tags, u } from "./art";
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
type ArtProps = { variant: Variant; tags: string[]; tagLine?: string[]; width?: number };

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

function MaryArt({ variant, tags, tagLine, width }: ArtProps) {
  const g = geo(variant, width);
  const hero = variant === "hero";
  const hover = variant === "hover";
  const card = !hero;
  const brand = hero || hover;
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
      <Piece
        src="/img/home/mary-screen.webp"
        contain
        x={card ? (g.w - 411) / 2 : g.w - 659}
        y={card ? (g.h - 273) / 2 : 37}
        w={card ? 411 : 659}
        h={card ? 273 : 427}
      />
      <div className="absolute left-0 top-0 flex items-center" style={{ padding: u(g.pad), gap: u(card ? 8 : 12) }}>
        <img
          src={hero ? "/img/mary-ai/fe5bf.svg" : hover ? "/img/mary-ai/logo-white.svg" : "/img/home/mary-mark.svg"}
          alt=""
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

function FinarumArt({ variant, tags, tagLine, width }: ArtProps) {
  const g = geo(variant, width);
  const hero = variant === "hero";
  const hover = variant === "hover";
  const card = !hero;
  const shots = ["/img/finarum/16177.webp", "/img/finarum/6cf21.webp", "/img/finarum/e6c0d.webp"];
  return (
    <Art width={g.w} height={g.h} className={hover ? "bg-[#e8f3ff]" : card ? "bg-surface" : ""}>
      {hero && (
        <>
          <div className="absolute inset-0" style={{ background: "rgba(27,132,255,0.1)" }} />
          <Piece src="/img/finarum/05a21.svg" x={296} y={-114} w={752} h={752} style={OVERLAY} />
        </>
      )}
      {hover && (
        <Piece src="/img/finarum/watermark.svg" x={102 + g.dx} y={-22} w={430} h={430} style={OVERLAY} />
      )}
      {shots.map((src, i) => (
        <Piece
          key={src}
          src={src}
          x={card ? 88 + i * 120.351 + 30.17 + g.dx : 567 + i * 183.478 + 46}
          y={card ? 86.5 : 50.2}
          w={card ? 112.48 : 171.479}
          h={card ? 235.896 : 359.63}
          radius={card ? 11.522 : 17.565}
        />
      ))}
      <div
        className="absolute left-0 top-0 flex items-center"
        style={{ padding: u(g.pad + (card ? 4.5 : 6)), gap: u(card ? 9 : 12) }}
      >
        <img
          src="/img/home/finarum-mark.svg"
          alt=""
          style={{ width: u(card ? 27 : 36), height: u(card ? 27 : 36) }}
        />
        <img
          src={card ? "/img/home/finarum-word.svg" : "/img/finarum/487bc.svg"}
          alt=""
          className={hover ? "" : "dark:hidden"}
          style={{ width: u(card ? 90 : 120), height: u(card ? 18 : 24) }}
        />
        <img
          src={card ? "/img/home/finarum-word-dark.svg" : "/img/finarum/487bc.svg"}
          alt=""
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
          <img src="/img/ipoteka/lock-white.svg" alt="" style={{ width: u(32), height: u(32) }} />
        ) : (
          <>
            <img src="/img/home/lock.svg" alt="" className="dark:hidden" style={{ width: u(32), height: u(32) }} />
            <img
              src="/img/home/lock-dark.svg"
              alt=""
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

function QrtifactArt({ variant, tags, tagLine, width }: ArtProps) {
  const g = geo(variant, width);
  const hero = variant === "hero";
  const hover = variant === "hover";
  const card = !hero;
  const shots = [
    "/img/qrtifact/79fe9.webp",
    "/img/qrtifact/a3f2b.webp",
    "/img/qrtifact/a4657.webp",
    "/img/qrtifact/75f4e.webp",
  ];
  return (
    <Art width={g.w} height={g.h} className={hover || hero ? "bg-[#f9e1e1]" : "bg-surface"}>
      {hero && <Piece src="/img/qrtifact/11f21.svg" x={167} y={-3} w={463} h={463} />}
      {hover && <Piece src="/img/qrtifact/watermark.svg" x={132 + g.dx} y={-3} w={438} h={438} />}
      {(card ? shots.slice(0, 2) : shots).map((src, i) => (
        <Piece
          key={src}
          src={src}
          x={card ? 199.5 + i * 145.12 + g.dx : 315.1 + i * 219.153}
          y={card ? 55 : (460 - 425.571) / 2}
          w={card ? 138.077 : 202.921}
          h={card ? 289.577 : 425.571}
          radius={card ? 14.144 : 20.786}
        />
      ))}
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
            <img
              src="/img/uzum-bank/6a852.webp"
              alt=""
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
        <>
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
          <Piece src="/img/remoutly/rem-big.svg" contain x={(1200 - 543) / 2} y={0} w={543} h={460} />
        </>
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
          <img src="/img/remoutly/rem-small.svg" alt="" style={{ width: u(32), height: u(32) }} />
          <img src="/img/remoutly/wordmark.svg" alt="" style={{ width: u(117.333), height: u(24.033) }} />
        </div>
      ) : (
        <Piece src="/img/remoutly/logo.svg" contain x={32} y={32} w={233} h={48} />
      )}
      <TagLine items={tagLine} x={g.pad} y={hero ? 92 : 54} tone={hover || hero ? "dark" : "themed"} big={hero} />
      <Tags items={tags} pad={g.pad} />
    </Art>
  );
}

function DocMaxxingArt({ variant, tags, tagLine, width }: ArtProps) {
  const g = geo(variant, width);
  const hero = variant === "hero";
  const hover = variant === "hover";
  const card = !hero;
  const brand = hero || hover;
  return (
    <Art width={g.w} height={g.h} className={brand ? "" : "bg-surface"}>
      {/* При наведении и на обложке кейса — светлый градиентный фон из макета; размытые пятна можно растягивать. */}
      {brand && (
        <Piece src="/img/docmaxxing/hover-bg.webp" x={0} y={0} w={g.w} h={g.h} style={{ objectFit: "fill" }} />
      )}
      {/* Новый дашборд в мокапе MacBook — размеры и позиции как у Mary Ai. */}
      <Piece
        src="/img/docmaxxing/macbook.webp"
        contain
        x={card ? (g.w - 411) / 2 : g.w - 659}
        y={card ? (g.h - 273) / 2 : 37}
        w={card ? 411 : 659}
        h={card ? 273 : 427}
      />
      <div className="absolute left-0 top-0 flex items-center" style={{ padding: u(g.pad), gap: u(card ? 8 : 12) }}>
        <img
          src="/img/docmaxxing/mark.webp"
          alt=""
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
}: {
  slug: CaseSlug;
  variant: Variant;
  tags: string[];
  /** Теги строкой под логотипом — для карточек на главной. */
  tagLine?: string[];
  /** Ширина холста карточки в пикселях макета, если карточка шире стандартной (504). */
  width?: number;
}) {
  const Component = arts[slug];
  return <Component variant={variant} tags={tags} tagLine={tagLine} width={width} />;
}

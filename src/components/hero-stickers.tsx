"use client";

import { useEffect, useRef, type CSSProperties, type PointerEvent } from "react";

/**
 * Стикеры: изначально разбросаны по краям первого экрана, перетаскиваются мышкой или пальцем
 * и их можно унести в любое место страницы.
 * Координаты — центр стикера в процентах от блока, ширина в пикселях. Раскладок три:
 * телефон (m), планшет и небольшой ноутбук (t), широкий экран от 1280px (d).
 * Стикеры без m и t показываются только на широком экране — на узком им не хватает места рядом с текстом.
 */
type Spot = { x: number; y: number; w: number };
type Sticker = { id: string; ratio: number; rot: number; d: Spot; t?: Spot; m?: Spot };

const stickers: Sticker[] = [
  { id: "figma", ratio: 298 / 400, rot: 8, d: { x: 13.5, y: 27, w: 74 }, t: { x: 10, y: 15, w: 60 }, m: { x: 12, y: 12, w: 44 } },
  { id: "folder", ratio: 399 / 400, rot: -5, d: { x: 18, y: 73, w: 122 }, t: { x: 10, y: 87, w: 96 }, m: { x: 13, y: 92, w: 66 } },
  { id: "good-design", ratio: 381 / 400, rot: 8, d: { x: 87.5, y: 25, w: 118 }, t: { x: 90, y: 16, w: 94 }, m: { x: 88, y: 14, w: 66 } },
  { id: "burst", ratio: 398 / 400, rot: 14, d: { x: 81.5, y: 76, w: 86 }, t: { x: 91, y: 88, w: 76 }, m: { x: 89, y: 93, w: 52 } },
];

/** Стикер не уходит за боковой край страницы ближе, чем на столько пикселей от своего центра. */
const EDGE = 24;
const MAX_TILT = 16;
/** Если тянуть стикер к верхнему или нижнему краю окна ближе этого расстояния, страница прокручивается сама. */
const SCROLL_ZONE = 72;
const SCROLL_SPEED = 14;

type Drag = {
  el: HTMLDivElement;
  startX: number;
  /** Вертикаль считается в координатах страницы, чтобы стикер не отставал от курсора при прокрутке. */
  startPageY: number;
  dx0: number;
  dy0: number;
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  clientX: number;
  clientY: number;
  lastX: number;
  lastT: number;
};

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function HeroStickers() {
  const drags = useRef(new Map<number, Drag>());
  const top = useRef(1);
  const frame = useRef(0);

  const place = (drag: Drag) => {
    drag.el.style.setProperty("--dx", `${clamp(drag.dx0 + drag.clientX - drag.startX, drag.minX, drag.maxX)}px`);
    drag.el.style.setProperty(
      "--dy",
      `${clamp(drag.dy0 + drag.clientY + window.scrollY - drag.startPageY, drag.minY, drag.maxY)}px`,
    );
  };

  // Пока стикер держат у края окна, страница едет следом — так его можно унести в любой блок ниже.
  const autoScroll = () => {
    frame.current = 0;
    if (drags.current.size === 0) return;
    for (const drag of drags.current.values()) {
      const down = drag.clientY - (window.innerHeight - SCROLL_ZONE);
      const up = SCROLL_ZONE - drag.clientY;
      const step = down > 0 ? Math.min(1, down / SCROLL_ZONE) : up > 0 ? -Math.min(1, up / SCROLL_ZONE) : 0;
      if (step !== 0) {
        window.scrollBy({ top: step * SCROLL_SPEED, behavior: "instant" });
        place(drag);
      }
    }
    frame.current = requestAnimationFrame(autoScroll);
  };

  const onDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const el = event.currentTarget;
    const layer = el.parentElement;
    if (!layer) return;
    // Без этого браузер начнёт выделять текст и тащить саму картинку.
    event.preventDefault();
    el.setPointerCapture(event.pointerId);

    const rect = el.getBoundingClientRect();
    const page = document.documentElement;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2 + window.scrollY;
    const dx0 = parseFloat(el.style.getPropertyValue("--dx")) || 0;
    const dy0 = parseFloat(el.style.getPropertyValue("--dy")) || 0;
    // Границы — вся страница: от верха первого экрана до самого низа, по ширине окна.
    const pageTop = layer.getBoundingClientRect().top + window.scrollY;
    drags.current.set(event.pointerId, {
      el,
      startX: event.clientX,
      startPageY: event.clientY + window.scrollY,
      dx0,
      dy0,
      minX: dx0 + EDGE - cx,
      maxX: dx0 + page.clientWidth - EDGE - cx,
      minY: dy0 + pageTop + EDGE - cy,
      // Снизу стикер остаётся на странице целиком, иначе он удлинял бы её.
      maxY: dy0 + page.scrollHeight - rect.height / 2 - 8 - cy,
      clientX: event.clientX,
      clientY: event.clientY,
      lastX: event.clientX,
      lastT: event.timeStamp,
    });
    el.dataset.dragging = "true";
    // Тот, который взяли последним, ложится поверх остальных.
    el.style.zIndex = String(++top.current);
    if (!frame.current) frame.current = requestAnimationFrame(autoScroll);
  };

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = drags.current.get(event.pointerId);
    if (!drag) return;
    drag.clientX = event.clientX;
    drag.clientY = event.clientY;
    place(drag);
    // Наклон в сторону движения: чем быстрее тянут, тем сильнее стикер отклоняется.
    const dt = Math.max(1, event.timeStamp - drag.lastT);
    const tilt = clamp(((event.clientX - drag.lastX) / dt) * 14, -MAX_TILT, MAX_TILT);
    drag.el.style.setProperty("--tilt", `${tilt.toFixed(1)}deg`);
    drag.lastX = event.clientX;
    drag.lastT = event.timeStamp;
  };

  const onUp = (event: PointerEvent<HTMLDivElement>) => {
    if (!drags.current.delete(event.pointerId)) return;
    const el = event.currentTarget;
    el.dataset.dragging = "false";
    el.style.setProperty("--tilt", "0deg");
  };

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-10">
      {stickers.map((item, index) => {
        const only = item.m ? undefined : "wide";
        const t = item.t ?? item.d;
        const m = item.m ?? item.d;
        const vars = {
          "--x": `${item.d.x}%`,
          "--y": `${item.d.y}%`,
          "--w": `${item.d.w}px`,
          "--tx": `${t.x}%`,
          "--ty": `${t.y}%`,
          "--tw": `${t.w}px`,
          "--mx": `${m.x}%`,
          "--my": `${m.y}%`,
          "--mw": `${m.w}px`,
          "--rot": `${item.rot}deg`,
          aspectRatio: String(item.ratio),
          animationDelay: `${0.5 + index * 0.07}s`,
        } as CSSProperties;
        return (
          <div
            key={item.id}
            className="sticker"
            data-only={only}
            data-cursor="grab"
            style={vars}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
          >
            <img src={`/img/stickers/${item.id}.webp`} alt="" draggable={false} />
          </div>
        );
      })}
    </div>
  );
}

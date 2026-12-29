"use client";

import { useEffect, useRef } from "react";

/**
 * Кастомный курсор.
 * - По умолчанию небольшой чёрный круг: backdrop-filter перекрашивает всё под ним — фон в чёрный, текст в белый.
 * - На ссылках и кнопках круг увеличивается.
 * - На элементах с `data-cursor="view"` (карточки кейсов) превращается в тёмный круг с надписью VIEW.
 * - На цветных кнопках со светлым текстом (`data-cursor="solid"`) — тот же большой круг, но с другим фильтром,
 *   чтобы белый текст кнопки оставался белым.
 * Работает только на устройствах с мышью; на тачскринах остаётся обычное поведение.
 */
const INTERACTIVE = "a, button, [role='button'], label, select, summary, [data-zoomable], [data-cursor='grab']";
const FOLLOW = 0.22;

type Mode = "default" | "link" | "view" | "solid";

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const view = viewRef.current;
    if (!dot || !view) return;
    const parts = [dot, view];
    const setData = (key: string, value: string) => parts.forEach((el) => (el.dataset[key] = value));
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const html = document.documentElement;
    html.classList.add("has-custom-cursor");

    const target = { x: -100, y: -100 };
    const current = { x: -100, y: -100 };
    let visible = false;
    let frame = 0;

    const setMode = (mode: Mode) => {
      if (dot.dataset.mode !== mode) setData("mode", mode);
    };

    const tick = () => {
      const k = reduceMotion ? 1 : FOLLOW;
      current.x += (target.x - current.x) * k;
      current.y += (target.y - current.y) * k;
      const transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
      dot.style.transform = transform;
      view.style.transform = transform;
      const settled = Math.abs(target.x - current.x) < 0.1 && Math.abs(target.y - current.y) < 0.1;
      frame = settled ? 0 : requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      target.x = event.clientX;
      target.y = event.clientY;
      if (!visible) {
        // Первое движение: ставим курсор сразу в точку, без «прилёта» из угла.
        current.x = target.x;
        current.y = target.y;
        visible = true;
        setData("visible", "true");
      }
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onOver = (event: PointerEvent) => {
      const el = event.target as Element | null;
      if (!el?.closest) return;
      if (el.closest("[data-cursor='view']")) setMode("view");
      else if (el.closest("[data-cursor='solid']")) setMode("solid");
      else if (el.closest(INTERACTIVE)) setMode("link");
      else setMode("default");
    };

    const onLeave = () => {
      visible = false;
      setData("visible", "false");
    };
    const onDown = () => setData("pressed", "true");
    const onUp = () => setData("pressed", "false");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    return () => {
      cancelAnimationFrame(frame);
      html.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <>
      {/* Отдельные слои: у точки backdrop-filter, у VIEW обычный тёмный круг. */}
      <div ref={dotRef} className="cursor cursor--dot" data-mode="default" data-visible="false" aria-hidden>
        <span className="cursor-dot" />
      </div>
      <div ref={viewRef} className="cursor" data-mode="default" data-visible="false" aria-hidden>
        <span className="cursor-view">View</span>
      </div>
    </>
  );
}

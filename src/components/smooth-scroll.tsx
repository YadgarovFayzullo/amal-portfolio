"use client";

import { useEffect } from "react";

/**
 * Скорость, с которой страница догоняет колесо (1/с). Меньше — мягче и тягучее, больше — резче.
 * При 14 страница доезжает примерно за треть секунды.
 */
const STIFFNESS = 14;
/** Насколько страница может уйти от ожидаемого места, прежде чем считаем, что её двигает кто-то другой. */
const DRIFT = 3;
/** Самый длинный шаг анимации, с: два кадра при 60 Гц. */
const MAX_STEP = 1 / 30;

/**
 * Плавная прокрутка колесом и трекпадом: колесо задаёт цель, страница едет к ней без рывков на старте и в конце.
 * Клавиатура, полоса прокрутки и касания остаются системными.
 * Если в системе включено «Уменьшить движение», прокрутка обычная.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let last = 0;
    let target = 0;
    let position = 0;
    let velocity = 0;

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      velocity = 0;
    };

    const tick = (now: number) => {
      // Страницу сдвинули иначе (клавиши, полоса прокрутки, переход на другую страницу) — не спорим.
      if (Math.abs(window.scrollY - position) > DRIFT) return stop();

      // Пружина без перелёта: точное решение, поэтому движение одинаковое на 60 и 120 Гц.
      // Если браузер задержал кадр, едем дальше с того же места, а не прыгаем вперёд на пропущенное.
      const dt = Math.min(MAX_STEP, Math.max(0, now - last) / 1000);
      last = now;
      const offset = position - target;
      const push = (velocity + STIFFNESS * offset) * dt;
      const decay = Math.exp(-STIFFNESS * dt);
      position = target + (offset + push) * decay;
      velocity = (velocity - STIFFNESS * push) * decay;

      const done = Math.abs(position - target) < 0.4 && Math.abs(velocity) < 8;
      if (done) position = target;
      window.scrollTo({ top: position, behavior: "instant" });
      if (done) return stop();
      frame = requestAnimationFrame(tick);
    };

    const onWheel = (event: WheelEvent) => {
      // Масштабирование, горизонтальная прокрутка и уже обработанные события — не наше дело.
      if (event.defaultPrevented || !event.cancelable || event.ctrlKey || event.shiftKey) return;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      // Открыто меню или просмотр картинки: страница под ними стоит.
      if (document.body.style.overflow === "hidden") return stop();
      if (insideScrollable(event.target)) return;

      event.preventDefault();
      const unit = event.deltaMode === 1 ? 32 : event.deltaMode === 2 ? window.innerHeight : 1;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (!frame) {
        position = target = window.scrollY;
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
      target = Math.min(max, Math.max(0, target + event.deltaY * unit));
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      window.removeEventListener("wheel", onWheel);
      stop();
    };
  }, []);

  return null;
}

/** Курсор над блоком со своей вертикальной прокруткой — крутим его, а не страницу. */
function insideScrollable(start: EventTarget | null) {
  for (let el = start instanceof Element ? start : null; el && el !== document.body; el = el.parentElement) {
    if (el.scrollHeight <= el.clientHeight + 1) continue;
    const { overflowY } = getComputedStyle(el);
    if ((overflowY === "auto" || overflowY === "scroll") && el !== document.documentElement) return true;
  }
  return false;
}

"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Плавное появление блоков при скролле.
 * Анимируются прямые дети контейнеров с атрибутом `data-reveal`
 * (кроме вложенных контейнеров `data-reveal` — у них анимируются уже их дети).
 * Класс `reveal` вешается только из JS, поэтому без JS контент виден сразу.
 */
const SELECTOR = "[data-reveal] > :not([data-reveal])";
const STAGGER_MS = 80;

export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const pending = new Set<HTMLElement>();

    // Если на странице есть стартовая анимация, первые видимые блоки ждут, пока она закончится.
    const introEndsAt = performance.now() + getIntroEndMs();

    const show = (elements: HTMLElement[]) => {
      const baseDelay = Math.max(0, Math.round(introEndsAt - performance.now()));
      elements
        .map((el) => ({ el, rect: el.getBoundingClientRect() }))
        .sort((a, b) => a.rect.top - b.rect.top || a.rect.left - b.rect.left)
        .forEach(({ el }, index) => {
          pending.delete(el);
          observer.unobserve(el);
          el.style.transitionDelay = `${baseDelay + index * STAGGER_MS}ms`;
          el.classList.add("is-visible");
          // После появления снимаем классы, чтобы вернулись собственные transition блока (hover и т.п.).
          const cleanup = (event: TransitionEvent) => {
            if (event.target !== el || event.propertyName !== "transform") return;
            el.removeEventListener("transitionend", cleanup);
            el.style.transitionDelay = "";
            el.classList.remove("reveal", "is-visible");
            el.dataset.revealed = "1";
          };
          el.addEventListener("transitionend", cleanup);
        });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target as HTMLElement);
        if (visible.length) show(visible);
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );

    // Блоки, которые проскочили мимо экрана (быстрый скролл, переход по якорю), показываем сразу.
    const onScroll = () => {
      if (!pending.size) return;
      const skipped = [...pending].filter((el) => el.getBoundingClientRect().bottom < 0);
      if (skipped.length) show(skipped);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const seen = new WeakSet<Element>();
    const track = (root: ParentNode) => {
      root.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
        if (el.dataset.revealed || seen.has(el)) return;
        seen.add(el);
        pending.add(el);
        el.classList.add("reveal");
        observer.observe(el);
      });
    };

    track(document);

    // Новые блоки (например, после «Показать все проекты») тоже появляются плавно.
    const mutations = new MutationObserver(() => track(document));
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  return null;
}

/** Когда закончится стартовая анимация (по самой поздней animation-delay у .intro / .intro-word), в мс. */
function getIntroEndMs() {
  const elements = document.querySelectorAll<HTMLElement>(".intro, .intro-word");
  if (!elements.length) return 0;
  let maxDelay = 0;
  elements.forEach((el) => {
    maxDelay = Math.max(maxDelay, parseFloat(getComputedStyle(el).animationDelay) || 0);
  });
  // Небольшой запас, чтобы следующий блок начинал выходить, когда предыдущий почти проявился.
  return Math.round(maxDelay * 1000) + 200;
}

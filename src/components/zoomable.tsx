"use client";

import { useEffect, useState } from "react";
import { Icon } from "./icon";
import { Img } from "./img";

type ZoomableProps = {
  src: string;
  /** Версия в исходном разрешении — открывается в просмотрщике. */
  full?: string;
  alt?: string;
  ratio: string;
  className?: string;
  label?: string;
};

/**
 * Схемы и User Flow мелкие в тексте, поэтому по клику открывается
 * полноразмерная версия: сначала вписанная в экран, вторым кликом — 1:1 со скроллом.
 */
export function Zoomable({ src, full, alt = "", ratio, className = "", label }: ZoomableProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={label}
        className="group/zoom relative block w-full cursor-zoom-in"
      >
        <Img src={src} alt={alt} sizes="(min-width: 832px) 800px, 100vw" className={`w-full object-cover ${className}`} style={{ aspectRatio: ratio }} />
        <span className="absolute bottom-3 right-3 flex size-8 items-center justify-center rounded-full bg-bg/80 text-fg opacity-0 backdrop-blur transition-opacity group-hover/zoom:opacity-100">
          <Icon name="zoom" size={16} />
        </span>
      </button>

      {open && <Lightbox src={full ?? src} alt={alt} onClose={() => setOpen(false)} />}
    </>
  );
}

/** Просмотрщик картинки на весь экран: клик по картинке — 1:1 со скроллом, Esc или фон — закрыть. */
export function Lightbox({ src, alt = "", onClose }: { src: string; alt?: string; onClose: () => void }) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-[rgba(31,31,31,0.96)] backdrop-blur-sm" onClick={onClose}>
      <div className="flex shrink-0 justify-end p-4">
        <button
          type="button"
          onClick={onClose}
          className="flex size-10 items-center justify-center rounded-full bg-white/10 text-white"
          aria-label="Close"
        >
          <Icon name="xmark" size={24} />
        </button>
      </div>
      <div
        className={`flex-1 ${zoomed ? "overflow-auto" : "flex items-center justify-center overflow-hidden"} p-4 pt-0`}
        onClick={(event) => event.stopPropagation()}
      >
        <img
          src={src}
          alt={alt}
          onClick={() => setZoomed((value) => !value)}
          className={zoomed ? "max-w-none cursor-zoom-out" : "max-h-full max-w-full cursor-zoom-in object-contain"}
        />
      </div>
    </div>
  );
}

/**
 * Открывает в просмотрщике любую картинку кейса с атрибутом `data-zoomable`
 * (скриншоты, экраны телефонов, мокапы). Один слушатель на всю страницу.
 */
export function ZoomImages() {
  const [current, setCurrent] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const img = (event.target as Element | null)?.closest?.<HTMLImageElement>("img[data-zoomable]");
      if (!img) return;
      setCurrent({ src: img.dataset.full || img.src, alt: img.alt });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!current) return null;
  return <Lightbox src={current.src} alt={current.alt} onClose={() => setCurrent(null)} />;
}

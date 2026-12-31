"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import light from "@/content/light-videos.json";

const lightVideos: string[] = light;
/** За сколько до появления на экране начинать загрузку постера и ролика. */
const AHEAD = "400px 0px";

/**
 * Зацикленный ролик без звука: играет, только пока виден на экране,
 * и не запускается, если в системе включено «уменьшение движения» — тогда остаётся постер.
 * Постер и начало ролика подгружаются, когда до него почти долистали.
 * Если рядом с файлом лежит лёгкая версия HEVC (список в light-videos.json), браузер берёт её, когда умеет играть.
 */
export function LoopVideo({
  src,
  poster,
  className = "",
  style,
  onFrame,
  eager = false,
}: {
  src: string;
  poster: string;
  className?: string;
  style?: CSSProperties;
  /** Вызывается на каждом кадре, пока ролик играет; time — секунда ролика. Функция должна быть стабильной. */
  onFrame?: (time: number) => void;
  /** Ролик стоит на первом экране: постер нужен сразу. */
  eager?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let buffer = () => {};
    const ahead = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        ahead.disconnect();
        setNear(true);
        if (still) return;
        // Ролик не должен отбирать канал у первого экрана, поэтому ждёт, пока страница загрузится.
        buffer = () => {
          if (video.preload === "none") video.preload = "auto";
        };
        if (document.readyState === "complete") buffer();
        else window.addEventListener("load", buffer, { once: true });
      },
      { rootMargin: AHEAD },
    );
    ahead.observe(video);

    const visible = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    if (!still) visible.observe(video);

    return () => {
      ahead.disconnect();
      visible.disconnect();
      window.removeEventListener("load", buffer);
    };
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video || !onFrame) return;
    let raf = 0;
    const tick = () => {
      onFrame(video.currentTime);
      raf = requestAnimationFrame(tick);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      tick();
    };
    const stop = () => cancelAnimationFrame(raf);
    video.addEventListener("play", start);
    video.addEventListener("pause", stop);
    if (!video.paused) start();
    return () => {
      stop();
      video.removeEventListener("play", start);
      video.removeEventListener("pause", stop);
    };
  }, [onFrame]);

  return (
    <video
      ref={ref}
      poster={eager || near ? poster : undefined}
      muted
      loop
      playsInline
      preload="none"
      className={className}
      style={style}
    >
      {lightVideos.includes(src) && (
        <source src={src.replace(/\.mp4$/, ".hevc.mp4")} type='video/mp4; codecs="hvc1.1.6.L123.B0"' />
      )}
      <source src={src} type="video/mp4" />
    </video>
  );
}

/** Сколько слой карточки гаснет после ухода курсора, мс (transition в project-card.tsx). */
const FADE = 350;

/**
 * Копия ролика для слоя карточки, который проявляется при наведении. Второй раз видео не качает и не раскодирует:
 * перерисовывает кадры того ролика, что уже играет под ним, поэтому они всегда совпадают.
 * Работает, только пока карточка под курсором или в фокусе.
 */
export function VideoMirror({
  poster,
  className = "",
  onFrame,
}: {
  poster: string;
  className?: string;
  onFrame?: (time: number) => void;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const group = canvas?.closest(".group");
    const video = canvas?.closest("[data-card-art]")?.querySelector("video");
    const context = canvas?.getContext("2d");
    if (!canvas || !group || !video || !context) return;

    let raf = 0;
    let timer = 0;
    const draw = () => {
      if (video.readyState >= 2) {
        if (canvas.width !== video.videoWidth) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
        }
        context.drawImage(video, 0, 0);
      }
      onFrame?.(video.currentTime);
      raf = requestAnimationFrame(draw);
    };
    const start = () => {
      clearTimeout(timer);
      if (raf || !canvas.clientWidth) return;
      // Пока ролик не загрузился, под ним виден постер — здесь тоже.
      canvas.style.backgroundImage = `url(${poster})`;
      draw();
    };
    const stop = () => {
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        cancelAnimationFrame(raf);
        raf = 0;
      }, FADE);
    };

    group.addEventListener("pointerenter", start);
    group.addEventListener("pointerleave", stop);
    group.addEventListener("focusin", start);
    group.addEventListener("focusout", stop);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      group.removeEventListener("pointerenter", start);
      group.removeEventListener("pointerleave", stop);
      group.removeEventListener("focusin", start);
      group.removeEventListener("focusout", stop);
    };
  }, [poster, onFrame]);

  return <canvas ref={ref} aria-hidden className={`bg-cover bg-center ${className}`} />;
}

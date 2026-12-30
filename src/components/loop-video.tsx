"use client";

import { useEffect, useRef, type CSSProperties } from "react";

/**
 * Зацикленный ролик без звука: играет, только пока виден на экране,
 * и не запускается, если в системе включено «уменьшение движения» — тогда остаётся постер.
 */
export function LoopVideo({
  src,
  poster,
  className = "",
  style,
  onFrame,
}: {
  src: string;
  poster: string;
  className?: string;
  style?: CSSProperties;
  /** Вызывается на каждом кадре, пока ролик играет; time — секунда ролика. Функция должна быть стабильной. */
  onFrame?: (time: number) => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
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
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      className={className}
      style={style}
    />
  );
}

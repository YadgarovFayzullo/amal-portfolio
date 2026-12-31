"use client";

import { useCallback, useRef } from "react";
import { u } from "./art";
import { Img } from "./img";
import { LoopVideo, VideoMirror } from "./loop-video";

/** Когда камера смотрит на верх телефона (0), а когда на низ (1): [секунда ролика, положение]. */
export type Pan = [time: number, position: number][];

const ease = (p: number) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2);

function at(pan: Pan, time: number) {
  const next = pan.findIndex(([t]) => t >= time);
  if (next < 0) return pan[pan.length - 1][1];
  if (next === 0) return pan[0][1];
  const [t0, a] = pan[next - 1];
  const [t1, b] = pan[next];
  return a + (b - a) * ease((time - t0) / (t1 - t0));
}

/**
 * Айфон с роликом на экране (мокап 640×1308, экран 572×1241 со скруглением 85).
 * Телефон может быть выше обложки: тогда по ходу ролика он сдвигается на shift вверх и обратно по точкам pan,
 * чтобы место нажатия всегда было видно.
 */
export function PhoneFilm({
  frame,
  src,
  poster,
  live,
  mirror,
  eager,
  x,
  y,
  w,
  shift,
  pan,
}: {
  frame: string;
  src: string;
  poster: string;
  live?: boolean;
  /** Слой, который проявляется при наведении: повторяет ролик карточки под ним. */
  mirror?: boolean;
  eager?: boolean;
  x: number;
  y: number;
  w: number;
  shift: number;
  pan: Pan;
}) {
  const box = useRef<HTMLDivElement>(null);
  const k = w / 640;
  const onFrame = useCallback(
    (time: number) => {
      if (box.current) box.current.style.transform = `translate3d(0, ${u(-shift * at(pan, time))}, 0)`;
    },
    [pan, shift],
  );

  return (
    <div ref={box} className="absolute" style={{ left: u(x), top: u(y), width: u(w), height: u(1308 * k) }}>
      <Img src={frame} sizes={`${Math.ceil(w * 1.12)}px`} className="absolute inset-0 size-full" />
      {live && (
        <div
          className="absolute overflow-hidden"
          style={{ left: u(34 * k), top: u(34 * k), width: u(572 * k), height: u(1241 * k), borderRadius: u(85 * k) }}
        >
          {mirror ? (
            <VideoMirror poster={poster} className="size-full object-cover" onFrame={onFrame} />
          ) : (
            <LoopVideo src={src} poster={poster} className="size-full object-cover" onFrame={onFrame} eager={eager} />
          )}
        </div>
      )}
    </div>
  );
}

import type { ComponentProps } from "react";
import variants from "@/content/image-variants.json";

const widths: Record<string, number> = variants;

/** Уменьшенные копии из public/img/opt (их готовит `npm run images`): браузер берёт ту, что подходит экрану. */
export function srcSet(src: string) {
  const full = widths[src];
  if (!full) return undefined;
  const base = src.replace(/^\/img\//, "/img/opt/").replace(/\.\w+$/, "");
  return `${base}-640.webp 640w, ${base}-1000.webp 1000w, ${src} ${full}w`;
}

/**
 * Картинка, которая грузится, только когда до неё почти долистали.
 * sizes — ширина на экране в CSS-пикселях: по ней выбирается копия с запасом под чёткие экраны.
 * В src всегда оригинал: его открывает просмотрщик.
 */
export function Img({ src, sizes, alt = "", loading = "lazy", ...rest }: ComponentProps<"img"> & { src: string }) {
  const set = sizes ? srcSet(src) : undefined;
  // loading и sizes стоят раньше src: Safari начинает загрузку, как только видит src.
  return (
    <img loading={loading} decoding="async" sizes={set && sizes} srcSet={set} src={src} alt={alt} {...rest} />
  );
}

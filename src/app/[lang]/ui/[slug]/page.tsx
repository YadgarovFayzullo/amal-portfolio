import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Blocks } from "@/components/case-blocks";
import { Icon } from "@/components/icon";
import { LoopVideo } from "@/components/loop-video";
import { ZoomImages } from "@/components/zoomable";
import { site } from "@/content/site";
import { getUiWork, uiWorks } from "@/content/ui-works";
import { hasLocale, locales, type Locale } from "@/lib/i18n";

export async function generateStaticParams() {
  return locales.flatMap((lang) => uiWorks.map((item) => ({ lang, slug: item.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/ui/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const item = getUiWork(slug);
  const locale: Locale = hasLocale(lang) ? lang : "ru";
  if (!item) return {};
  return { title: `${item.name[locale]} — ${site.name[locale]}`, description: item.intro[locale] };
}

/**
 * Страница UI-работы. Сверху широкая обложка: название и подпись слева, ролик или главный экран справа,
 * фон работы растянут на всю обложку. Ниже — тот же разбор, что у больших кейсов: контекст, проблема, решение.
 */
export default async function UiWorkPage({ params }: PageProps<"/[lang]/ui/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const item = getUiWork(slug);
  if (!item) notFound();

  const fill = item.backdropColor
    ? { backgroundColor: item.backdropColor }
    : item.backdrop
      ? { backgroundImage: `url(${item.backdrop})`, backgroundSize: "100% 100%" }
      : undefined;
  const ink = fill
    ? { title: "text-[#1f1f1f]", text: "text-[#1f1f1f]/65" }
    : { title: "text-fg", text: "text-secondary" };
  const visual = "ui-feature-video block aspect-[4/5] w-full object-cover";

  return (
    <article className="flex flex-col">
      <section data-reveal className="mx-auto flex w-full max-w-[1440px] flex-col gap-1 px-4 py-4 md:px-30 md:py-8">
        <div className="flex w-full items-center">
          <Link
            href={`/${lang}`}
            className="flex items-center gap-2 rounded-[18px] p-2 text-xs font-semibold text-fg hover:opacity-70"
          >
            <Icon name="arrow-left-sm" size={16} />
            {site.ui.back[lang]}
          </Link>
        </div>

        <div className="grid overflow-hidden rounded-[24px] bg-surface md:grid-cols-[1fr_minmax(0,38%)] md:rounded-[32px]">
          <div className="relative order-2 md:order-1">
            {fill && (
              <div aria-hidden className="absolute inset-0 -scale-y-100 md:-scale-x-100 md:scale-y-100" style={fill} />
            )}
            <div className="relative flex h-full flex-col justify-between gap-6 p-6 md:p-12">
              <div className="flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`rounded-2xl px-2 py-1 text-xs font-semibold leading-4 ${fill ? "bg-white/70 text-[#1f1f1f]" : "bg-bg text-fg"}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex flex-col gap-3">
                <p
                  className={`font-display text-[40px] leading-[44px] tracking-[-0.64px] md:text-[72px] md:leading-[72px] ${ink.title}`}
                >
                  {item.name[lang]}
                </p>
                <p
                  className={`max-w-[420px] text-base font-medium leading-5 md:text-lg md:leading-6 ${ink.text}`}
                >
                  {item.subtitle[lang]}
                </p>
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2" style={fill}>
            {item.video ? (
              <LoopVideo src={item.video} poster={item.cover} className={visual} eager />
            ) : (
              <img src={item.cover} alt="" data-zoomable className={visual} />
            )}
          </div>
        </div>
      </section>

      <div data-reveal className="mx-auto flex w-full max-w-[800px] flex-col gap-8 px-4 pb-12 pt-8 md:pb-20">
        <section data-reveal className="flex flex-col gap-6">
          <h1 className="font-display text-[32px] leading-[36px] tracking-[-0.48px] text-fg md:text-[48px] md:leading-[48px]">
            {item.title[lang]}
          </h1>
          <p className="text-base leading-5 text-fg">{item.intro[lang]}</p>
          {item.role && (
            <>
              <div className="h-px w-full bg-line" />
              <dl className="flex items-start gap-4">
                <div className="flex flex-1 flex-col gap-2">
                  <dt className="text-xs font-medium leading-4 text-secondary">{site.ui.role[lang]}</dt>
                  <dd className="text-sm leading-5 text-fg">{item.role[lang]}</dd>
                </div>
                {item.team && (
                  <div className="flex flex-1 flex-col gap-2">
                    <dt className="text-xs font-medium leading-4 text-secondary">{site.ui.team[lang]}</dt>
                    <dd className="flex flex-col gap-1 text-sm leading-5 text-fg">
                      {item.team.map((member) => (
                        <span key={member.en}>{member[lang]}</span>
                      ))}
                    </dd>
                  </div>
                )}
              </dl>
            </>
          )}
        </section>

        {item.sections.map((section) => (
          <section key={section.title.en} data-reveal className="flex flex-col gap-6">
            <h2 className="text-2xl font-semibold leading-7 text-fg">{section.title[lang]}</h2>
            <Blocks blocks={section.blocks} locale={lang} />
          </section>
        ))}
      </div>

      <ZoomImages />
    </article>
  );
}

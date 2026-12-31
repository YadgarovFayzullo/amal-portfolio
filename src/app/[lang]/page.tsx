import { notFound } from "next/navigation";
import { CareerList } from "@/components/career";
import { HeroStickers } from "@/components/hero-stickers";
import { Img } from "@/components/img";
import { ProjectsSection } from "@/components/projects-section";
import { Reviews } from "@/components/reviews";
import { UiWorksSection } from "@/components/ui-works-section";
import { career, contacts, education, site } from "@/content/site";
import { hasLocale } from "@/lib/i18n";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  // Тайминги стартовой анимации: аватар → «product designer» → заголовок по словам → теги → кнопка.
  const focusStart = LEAD_START + wordCount(site.hero.lead[lang]) * WORD_STEP + 0.1;
  const buttonStart = focusStart + wordCount(site.hero.focus[lang]) * WORD_STEP + 0.1;

  return (
    <>
      {/* Первый экран занимает всю высоту окна за вычетом шапки, чтобы блок проектов начинался ниже сгиба. */}
      <section className="relative mx-auto flex min-h-[calc(100svh-4rem)] w-full max-w-[1440px] items-center justify-center px-4 pb-10 pt-10 md:min-h-[calc(100svh-5rem)] md:px-20 md:pb-14 md:pt-14">
        <div className="flex w-full max-w-[800px] flex-col items-center">
          <div className="flex flex-col items-center gap-4">
            <Img
              src="/img/home/avatar.webp"
              // Фото горизонтальное и обрезается до квадрата, поэтому ширина с запасом.
              sizes="230px"
              loading="eager"
              fetchPriority="high"
              alt={site.name[lang]}
              className="intro size-[112px] rounded-2xl object-cover md:size-[152px]"
              style={introDelay(0)}
            />
            <div className="flex flex-col items-center gap-2">
              <p style={introDelay(0.15)} className="intro font-display text-[48px] leading-[52px] tracking-[-0.64px] text-[#21201c] dark:text-white md:text-[64px] md:leading-[64px]">
                product
              </p>
              <p style={introDelay(0.25)} className="intro rounded-lg bg-accent-soft px-2 font-pixel text-[48px] leading-[52px] tracking-[-0.64px] text-[#21201c] dark:text-white md:text-[64px] md:leading-[64px]">
                designer
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center gap-2 text-center tracking-[-0.9px] md:mt-14">
            <h1 className="text-[26px] font-medium leading-8 text-fg md:text-4xl md:leading-10">
              <Words text={site.hero.lead[lang]} start={LEAD_START} />
            </h1>
            <p className="text-2xl font-medium leading-7 text-subtle md:text-[32px] md:leading-9">
              <Words text={site.hero.focus[lang]} start={focusStart} />
            </p>
          </div>

          <a
            href={contacts.telegram}
            target="_blank"
            rel="noreferrer"
            style={introDelay(buttonStart)}
            data-cursor="solid"
            className="btn-3d intro mt-10 md:mt-12"
          >
            {/* Сама кнопка — внутренний блок: у ссылки transform занят стартовой анимацией. */}
            <span className="btn-3d-face">{site.ui.connect[lang]}</span>
          </a>
        </div>
        <HeroStickers />
      </section>

      <ProjectsSection locale={lang} />

      <UiWorksSection locale={lang} />

      <section data-reveal className="mx-auto flex w-full max-w-[1440px] flex-col gap-12 px-4 py-10 md:gap-16 md:px-50 md:py-16">
        <div className="flex flex-col gap-6 md:gap-8">
          <h2 className="text-center font-display text-[28px] leading-8 tracking-[-0.4px] text-fg md:text-[40px] md:leading-[44px]">{site.ui.career[lang]}</h2>
          <CareerList items={career} locale={lang} />
        </div>
        <div className="flex flex-col gap-6 md:gap-8">
          <h2 className="text-center font-display text-[28px] leading-8 tracking-[-0.4px] text-fg md:text-[40px] md:leading-[44px]">{site.ui.education[lang]}</h2>
          <CareerList items={education} locale={lang} divided={false} />
        </div>
      </section>

      <Reviews locale={lang} />
    </>
  );
}

const LEAD_START = 0.4;
const WORD_STEP = 0.03;

function introDelay(seconds: number) {
  return { animationDelay: `${seconds.toFixed(2)}s` };
}

function wordCount(text: string) {
  return text.split(/\s+/).filter(Boolean).length;
}

/** Текст, который проявляется по словам: каждое слово выходит из размытия с небольшой задержкой. */
function Words({ text, start }: { text: string; start: number }) {
  const words = text.split(/\s+/).filter(Boolean);
  return words.map((word, index) => (
    <span key={index}>
      <span className="intro-word" style={introDelay(start + index * WORD_STEP)}>
        {word}
      </span>
      {index < words.length - 1 ? " " : null}
    </span>
  ));
}

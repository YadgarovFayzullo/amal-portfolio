import { t, type Text } from "@/lib/i18n";
import type { Block, Case } from "../types";

const img = (file: string) => `/img/docmaxxing/${file}.webp`;

/** Скриншот 1800×1125 с подписью сверху: непрозрачный, поэтому не в gallery, а отдельным блоком с рамкой. */
const shot = (file: string, label: Text): Block => ({
  type: "image",
  src: img(file),
  ratio: "1800 / 1125",
  label,
  labelSize: "sm",
  framed: "rounded",
});

export const docmaxxing: Case = {
  slug: "docmaxxing",
  name: "DocMaxxing",
  subtitle: t("AI service for students", "AI-сервис для студентов"),
  tags: ["EdTech", "AI", "B2C"],
  title: t(
    "DocMaxxing — from a developer-built site to a product",
    "DocMaxxing — from a developer-built site to a product",
  ),
  intro: t(
    "DocMaxxing helps students check a text for signs of AI, rewrite it to sound human and format the paper. Together with Claude I rebuilt its interface.",
    "DocMaxxing помогает студентам проверить текст на признаки ИИ, переписать его «по-человечески» и оформить работу. Вместе с Claude я пересобрал его интерфейс.",
  ),
  role: t("Product Designer", "Product Designer"),
  team: [t("Designer", "Designer"), t("Developers", "Developers"), t("Claude", "Claude")],
  sections: [
    {
      title: t("01 — Context", "01 — Контекст"),
      blocks: [
        {
          type: "p",
          text: t(
            "The product already worked and made money, but the programmers had put the interface together themselves, without a designer.",
            "Продукт уже работал и приносил деньги, но интерфейс программисты собрали сами, без дизайнера.",
          ),
        },
        {
          type: "facts",
          items: [
            { value: t("5", "5"), label: t("weeks: Oct 22 — Nov 24, 2026", "недель: 22 окт. — 24 нояб. 2026") },
            { value: t("20+", "20+"), label: t("screens and states", "экранов и состояний") },
            { value: t("170+", "170+"), label: t("iterations with Claude", "итераций с Claude") },
            { value: t("2", "2"), label: t("themes: light and dark", "темы: светлая и тёмная") },
          ],
        },
      ],
    },
    {
      title: t("02 — Problem", "02 — Проблема"),
      blocks: [
        {
          type: "p",
          medium: true,
          text: t(
            "The features were there, the logic for the user was not.",
            "Функции были, а логики для пользователя не было.",
          ),
        },
        shot("before-humanizer", t("Before — Humanizer", "Было — Humanizer")),
        shot("before-turnitin", t("Before — Turnitin check", "Было — проверка Turnitin")),
        {
          type: "callout",
          lines: [
            t(
              "The task: rebuild the interface of a live product — UX first, then the visuals, then a landing page.",
              "Задача: пересобрать интерфейс работающего продукта — сначала UX, потом визуал, потом лендинг.",
            ),
          ],
        },
      ],
    },
    {
      title: t("03 — Solution", "03 — Решение"),
      blocks: [
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("UX first, on the old interface", "Сначала UX — на старом интерфейсе") },
            {
              type: "p",
              text: t(
                "I moved the interface into a local prototype: one HTML file, mock data, a state switcher.",
                "Перенёс интерфейс в локальный прототип: один HTML-файл, моковые данные, переключатель состояний.",
              ),
            },
            {
              type: "ps",
              problem: t(
                "A dozen ungrouped items in the sidebar.",
                "Десяток пунктов в сайдбаре без группировки.",
              ),
              solution: t(
                "Navigation is grouped by task, and the tools form one flow: check for AI → rewrite → check again.",
                "Навигация сгруппирована по задачам, а инструменты связаны в сценарий: проверить на ИИ → переписать → проверить ещё раз.",
              ),
            },
            {
              type: "ps",
              problem: t(
                "The price in credits shows up before the value: “Cost 25 → 12 Credits” right next to the input.",
                "Цена в кредитах видна раньше пользы: «Cost 25 → 12 Credits» рядом с полем ввода.",
              ),
              solution: t(
                "Price and limits moved from the centre of the screen to a calm counter at the top.",
                "Цена и лимиты переехали из центра экрана в спокойный счётчик сверху.",
              ),
            },
          ],
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("Style in Figma", "Стиль в Figma") },
            {
              type: "p",
              text: t(
                "A few key screens defined the language: typography, radii, density, the accent colour and how cards behave.",
                "Несколько ключевых экранов задали язык: типографику, радиусы, плотность, цвет акцента и поведение карточек.",
              ),
            },
            {
              type: "image",
              src: img("figma"),
              ratio: "2000 / 1164",
              label: t("Key screens in Figma", "Ключевые экраны в Figma"),
              labelSize: "sm",
              framed: "rounded",
            },
          ],
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("New interface", "Новый интерфейс") },
            {
              type: "p",
              text: t(
                "I loaded the HeroUI design system and my Figma screens into Claude, and the whole prototype moved to the new UI. Humanizer puts the source and the result side by side; the detector marks sentences that look like AI and offers to rewrite them.",
                "Загрузил в Claude дизайн-систему HeroUI и экраны из Figma — так весь прототип переехал на новый интерфейс. Humanizer показывает исходник и результат рядом, детектор отмечает похожие на ИИ предложения и предлагает их переписать.",
              ),
            },
            {
              type: "video",
              src: "/video/docmaxxing-detector.mp4",
              poster: img("detector-poster"),
              ratio: "1920 / 1200",
              wide: true,
              label: t("Checking a document in AI Detector", "Проверка документа в AI Detector"),
            },
            shot("after-humanizer", t("After — Humanizer", "Стало — Humanizer")),
            shot("after-detector", t("After — AI Detector", "Стало — детектор")),
          ],
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("Details", "Детали") },
            {
              type: "ps",
              problem: t(
                "The backend can’t stream text: during processing the user sees only a spinner.",
                "Бэкенд не отдаёт текст потоком: во время обработки пользователь видит только крутящийся кружок.",
              ),
              solution: t(
                "A highlight runs over the text, and a bar with a percentage fills at the top right.",
                "По тексту бежит подсветка, а справа сверху заполняется полоса с процентом.",
              ),
            },
            shot("after-wait", t("Waiting in Humanizer", "Ожидание в Humanizer")),
            {
              type: "cards",
              cols: 3,
              items: [
                {
                  text: t(
                    "The tool opens right on the dashboard, with no welcome block.",
                    "Инструмент открывается сразу на дашборде, без приветственного блока.",
                  ),
                },
                {
                  text: t(
                    "Headings and lists survive pasting from Word and Google Docs.",
                    "Заголовки и списки сохраняются при вставке из Word и Google Docs.",
                  ),
                },
                {
                  text: t(
                    "One upload pattern instead of native “Choose File” buttons.",
                    "Один способ загрузки вместо нативных кнопок «Choose File».",
                  ),
                },
              ],
            },
            shot("after-dashboard", t("After — dashboard", "Стало — дашборд")),
          ],
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("Landing page", "Лендинг") },
            {
              type: "ps",
              problem: t(
                "Getting to know the product started with pricing in credits.",
                "Знакомство с продуктом начиналось с тарифов в кредитах.",
              ),
              solution: t(
                "A free tool in the first screen: three tries without sign-up, so the result comes before the request to pay.",
                "Бесплатный инструмент в первом экране: три попытки без регистрации, результат виден до просьбы заплатить.",
              ),
            },
            shot("before-pricing", t("Before — pricing", "Было — тарифы")),
            shot("after-landing", t("After — landing page", "Стало — лендинг")),
          ],
        },
      ],
    },
    {
      title: t("04 — Result", "04 — Результат"),
      blocks: [
        {
          type: "p",
          medium: true,
          text: t(
            "The product no longer looks like an internal admin panel: the path is short, the tools are connected, and waiting and limits no longer scare people away.",
            "Продукт перестал выглядеть как внутренняя админка: путь стал коротким, инструменты связаны, а ожидание и лимиты больше не отпугивают.",
          ),
        },
        { type: "subtitle", text: t("What I took away", "Что я вынес") },
        {
          type: "cards",
          cols: 3,
          items: [
            {
              num: "1",
              text: t(
                "UX on the old interface first is faster: the logic is tested in a live prototype.",
                "Сначала UX на старом интерфейсе — так быстрее: логика проверяется в живом прототипе.",
              ),
            },
            {
              num: "2",
              text: t(
                "A couple of Figma screens set the style; the design system and Claude carry the rest into code.",
                "Пары экранов в Figma хватает, чтобы задать стиль: остальное доводят дизайн-система и Claude.",
              ),
            },
            {
              num: "3",
              text: t(
                "Backend limits are design material too: that is where the waiting highlight came from.",
                "Ограничения бэкенда — тоже материал для дизайна: так появилась подсветка ожидания.",
              ),
            },
          ],
        },
        {
          type: "link",
          href: "https://docmaxxing.com/app#/home",
          text: t("Try DocMaxxing live", "Попробовать DocMaxxing"),
        },
      ],
    },
  ],
};

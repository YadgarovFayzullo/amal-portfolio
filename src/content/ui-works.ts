import { t, type Text } from "@/lib/i18n";
import { uzumBank } from "./cases/uzum-bank";
import type { Section } from "./types";

/** UI-работа: карточка на главной и страница с обложкой и разбором «контекст → проблема → решение». */
export type UiWork = {
  slug: string;
  name: Text;
  /** Строка под названием на карточке и на обложке страницы. */
  subtitle: Text;
  tags: string[];
  /** Заголовок страницы. */
  title: Text;
  /** Вводный абзац под заголовком. */
  intro: Text;
  role?: Text;
  team?: Text[];
  /** Главный визуал 4:5: картинка с телефоном на фоне. Если есть ролик, она служит его первым кадром. */
  cover: string;
  /** Ролик вместо картинки: mp4 из public/video. */
  video?: string;
  /** Тот же фон без телефона: им заливается вся карточка на главной и обложка страницы. */
  backdrop?: string;
  /** Ровный цвет вместо картинки: тот же, что в кадре ролика. */
  backdropColor?: string;
  sections: Section[];
};

const wardrobeImg = (file: string) => `/img/ui/wardrobe/${file}`;

/** Экраны сняты с интерактивного прототипа (UI projects/wardrobe). */
const wardrobe: UiWork = {
  slug: "wardrobe",
  name: t("Wardrobe", "Гардероб"),
  subtitle: t(
    "An app that builds an outfit from your own clothes",
    "Приложение, которое собирает образ из ваших вещей",
  ),
  tags: ["Mobile", "Concept"],
  title: t("Wardrobe — an outfit from your own clothes", "Гардероб — образ из своих вещей"),
  intro: t(
    "A mobile app concept: an outfit is assembled from your own clothes in layers, a stylist picks a combination from a description, and finished outfits are kept in the wardrobe.",
    "Концепт мобильного приложения: образ собирается из своих вещей по слоям, стилист подбирает сочетание по описанию, а готовые образы хранятся в гардеробе.",
  ),
  cover: wardrobeImg("poster.webp"),
  video: "/video/wardrobe.mp4",
  backdrop: wardrobeImg("gradient.webp"),
  sections: [
    {
      title: t("01 — Context", "01 — Контекст"),
      blocks: [
        {
          type: "p",
          text: t(
            "The idea is to treat a wardrobe as a constructor. Each item is photographed once, and after that an outfit is put together on the screen — without taking everything out of the closet.",
            "Идея — относиться к гардеробу как к конструктору. Каждая вещь снимается один раз, а дальше образ собирается на экране — не доставая всё из шкафа.",
          ),
        },
        {
          type: "facts",
          items: [
            {
              value: t("4", "4"),
              label: t("layers: outerwear, top, bottom, shoes", "слоя: верхняя одежда, торс, низ, обувь"),
            },
            { value: t("6", "6"), label: t("quick requests to the stylist", "быстрых запросов стилисту") },
            {
              value: t("4", "4"),
              label: t("categories out of the box, plus your own", "категории из коробки и свои собственные"),
            },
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
            "There are plenty of clothes, but the combinations have to be kept in your head.",
            "Вещей много, а сочетания приходится держать в голове.",
          ),
        },
        {
          type: "cards",
          cols: 3,
          items: [
            {
              num: "1",
              text: t(
                "Items lie separately — you cannot see the whole outfit until you put it on.",
                "Вещи лежат отдельно — образ целиком не увидеть, пока не наденешь.",
              ),
            },
            {
              num: "2",
              text: t(
                "For every occasion and weather the outfit is invented from scratch.",
                "Под каждый повод и погоду образ придумывается заново.",
              ),
            },
            {
              num: "3",
              text: t("Good combinations are forgotten.", "Удачные сочетания забываются."),
            },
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
            { type: "subtitle", text: t("An outfit in layers", "Образ по слоям") },
            {
              type: "ps",
              problem: t(
                "Items lie separately — the whole outfit is hard to imagine.",
                "Вещи лежат отдельно — образ целиком не представить.",
              ),
              solution: t(
                "Four rails: outerwear, top, bottom and shoes. Swipe any of them and the outfit changes in front of you. Categories narrow the rails down to the items for an occasion.",
                "Четыре ленты: верхняя одежда, торс, низ и обувь. Листаешь любую — образ меняется на глазах. Категории сужают ленты до вещей под повод.",
              ),
            },
            {
              type: "shots",
              items: [
                { src: wardrobeImg("outfit.webp"), caption: t("Building an outfit", "Сборка образа") },
                { src: wardrobeImg("closet.webp"), caption: t("All items", "Все вещи") },
                { src: wardrobeImg("categories.webp"), caption: t("Categories", "Категории") },
              ],
            },
          ],
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("Chat with the stylist", "Чат со стилистом") },
            {
              type: "ps",
              problem: t(
                "For every occasion and weather the outfit has to be invented again.",
                "Под повод и погоду образ каждый раз приходится придумывать заново.",
              ),
              solution: t(
                "You write the occasion, the weather or the mood — the stylist assembles an outfit from your own clothes and explains the choice in one line. It runs on the device, without the internet.",
                "Пишешь повод, погоду или настроение — стилист собирает образ из своих вещей и одной строкой объясняет выбор. Работает на устройстве, без интернета.",
              ),
            },
            {
              type: "shots",
              items: [
                { src: wardrobeImg("stylist.webp"), caption: t("Request", "Запрос") },
                {
                  src: wardrobeImg("picked.webp"),
                  caption: t("Answer: a date, rain", "Ответ: свидание, дождь"),
                },
                { src: wardrobeImg("office.webp"), caption: t("Answer: the office", "Ответ: офис") },
              ],
            },
            {
              type: "callout",
              lines: [
                t(
                  "Quick requests under the input: “Trendy”, “Surprise me”, “Warm and cosy”, “To the office”, “On a date”, “Sporty”.",
                  "Быстрые запросы под полем ввода: «По моде», «Удиви меня», «Тепло и уютно», «В офис», «На свидание», «Спортивно».",
                ),
              ],
            },
          ],
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("Items and the wardrobe", "Вещи и гардероб") },
            {
              type: "ps",
              problem: t(
                "Entering clothes by hand takes too long.",
                "Заносить вещи вручную слишком долго.",
              ),
              solution: t(
                "You photograph an item on a plain background — the background is removed, and all that is left is to pick the type and the name.",
                "Снимаешь вещь на ровном фоне — фон убирается, остаётся выбрать тип и название.",
              ),
            },
            {
              type: "ps",
              problem: t("Good combinations are forgotten.", "Удачные сочетания забываются."),
              solution: t(
                "A finished outfit goes on a hanger in the wardrobe: it can be worn again, changed or removed.",
                "Готовый образ вешается в гардероб: его можно надеть снова, изменить или удалить.",
              ),
            },
            {
              type: "shots",
              items: [
                { src: wardrobeImg("new-item.webp"), caption: t("New item", "Новая вещь") },
                { src: wardrobeImg("rack.webp"), caption: t("Saved outfits", "Сохранённые образы") },
              ],
            },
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
            "An interactive prototype in which every flow works: build an outfit, ask the stylist, add an item and save the outfit.",
            "Интерактивный прототип, в котором работает каждый сценарий: собрать образ, спросить стилиста, добавить вещь и сохранить образ.",
          ),
        },
      ],
    },
  ],
};

const uzumImg = (file: string) => `/img/ui/uzum-filters/${file}`;

/**
 * Uzum Bank: разбор целиком взят из прежнего большого кейса (cases/uzum-bank.ts),
 * последним разделом — вторая итерация с фильтрами. Её экраны сняты с интерактивного прототипа (UI projects/uzum-filters).
 */
const uzumFilters: UiWork = {
  slug: "uzum-bank",
  name: t("Uzum Bank", "Uzum Bank"),
  subtitle: t(
    "Operation history with a category chart and filters",
    "История операций с диаграммой по категориям и фильтрами",
  ),
  tags: ["FinTech", "B2C", "Mobile"],
  title: uzumBank.title,
  intro: uzumBank.intro,
  role: uzumBank.role,
  team: uzumBank.team,
  cover: uzumImg("film-poster.webp"),
  video: "/video/uzum-bank.mp4",
  backdropColor: "#e6dcfd",
  sections: [
    ...uzumBank.sections,
    {
      title: t("05 — Second iteration", "05 — Вторая итерация"),
      blocks: [
        {
          type: "p",
          text: t(
            "A new version of the same flow, assembled as an interactive prototype.",
            "Новый вариант того же сценария, собранный интерактивным прототипом.",
          ),
        },
        {
          type: "ps",
          problem: t(
            "The chart and the list of operations were on different screens.",
            "Диаграмма и список операций были на разных экранах.",
          ),
          solution: t(
            "Totals, the category chart and the operations are on one screen. Tapping a segment or a chip leaves a single category in the list.",
            "Итоги, диаграмма по категориям и операции — на одном экране. Нажатие на сегмент или чип оставляет в списке одну категорию.",
          ),
        },
        {
          type: "ps",
          problem: t("The filter opened as a separate page.", "Фильтр открывался отдельной страницей."),
          solution: t(
            "The filter is a sheet over the history: period, operation type, categories and amount.",
            "Фильтр — лист поверх истории: период, тип операции, категории и сумма.",
          ),
        },
        {
          type: "shots",
          items: [
            { src: uzumImg("category.webp"), caption: t("One category in focus", "Одна категория в фокусе") },
            { src: uzumImg("filter-picked.webp"), caption: t("Filter", "Фильтр") },
            { src: uzumImg("filtered.webp"), caption: t("Filter applied", "Фильтр применён") },
            { src: uzumImg("dates.webp"), caption: t("Choosing the period", "Выбор периода") },
            { src: uzumImg("income.webp"), caption: t("Income", "Поступления") },
            { src: uzumImg("card.webp"), caption: t("Card screen", "Экран карты") },
          ],
        },
      ],
    },
  ],
};

/** Порядок UI-работ на главной. */
export const uiWorks: UiWork[] = [wardrobe, uzumFilters];

export const getUiWork = (slug: string) => uiWorks.find((item) => item.slug === slug);

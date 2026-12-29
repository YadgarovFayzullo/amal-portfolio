import { t } from "@/lib/i18n";
import type { Case } from "../types";

const img = (file: string) => `/img/remoutly/${file}`;

export const remoutly: Case = {
  slug: "remoutly",
  name: "Remoutly",
  subtitle: t(
    "Mobile app for finding and booking coworking spaces",
    "Мобильное приложение для поиска и бронирования коворкингов",
  ),
  tags: ["Startup", "B2C", "mobile"],
  title: t(
    "Remoutly — mobile app for finding and booking coworking spaces.",
    "Remoutly — mobile app for finding and booking coworking spaces.",
  ),
  intro: t(
    "An MVP mobile app: I designed the coworking search and booking flow, from the CJM and User Flow to a working prototype.",
    "MVP мобильного приложения: спроектировал сценарий поиска и бронирования коворкингов — от CJM и User Flow до рабочего прототипа.",
  ),
  role: t("Product Designer", "Product Designer"),
  team: [t("Designer", "Designer"), t("Engineer", "Engineer")],
  sections: [
    {
      title: t("01 — Context", "01 — Контекст"),
      blocks: [
        {
          type: "p",
          text: t(
            "Remoutly is a mobile app for finding and booking a desk in a coworking space. The audience: freelancers, remote workers, small startups and teams.",
            "Remoutly — мобильное приложение для поиска и бронирования рабочих мест в коворкингах. Аудитория: фрилансеры, удалёнщики, небольшие стартапы и команды.",
          ),
        },
        {
          type: "facts",
          items: [
            { value: t("8", "8"), label: t("respondents interviewed", "респондентов в интервью") },
            { value: t("5–7", "5–7"), label: t("actions to book with competitors", "действий до брони у конкурентов") },
            { value: t("2–3", "2–3"), label: t("steps in the hypothesis", "шага — гипотеза") },
            { value: t("3", "3"), label: t("steps in the final flow", "шага в итоговом флоу") },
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
            "Remote workers waste time looking for a coworking space.",
            "Удалённые специалисты теряют время на поиск коворкинга.",
          ),
        },
        {
          type: "p",
          text: t(
            "Existing services do not show what is available right now, and booking takes calls or long correspondence.",
            "Сервисы не показывают доступность здесь и сейчас, а бронирование требует звонков или долгой переписки.",
          ),
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("Competitors", "Конкуренты") },
            {
              type: "cards",
              cols: 3,
              items: [
                {
                  num: "1",
                  text: t(
                    "Booking is multi-step everywhere: 5–7 actions to confirmation.",
                    "Бронирование везде многошаговое: 5–7 действий до подтверждения.",
                  ),
                },
                {
                  num: "2",
                  text: t(
                    "Price and availability are hidden until the last step.",
                    "Цена и доступность скрыты до последнего шага.",
                  ),
                },
                {
                  num: "3",
                  text: t(
                    "Every service is web-only, with no mobile app.",
                    "Все сервисы только веб, без мобильного приложения.",
                  ),
                },
              ],
            },
            {
              type: "image",
              src: img("41216.webp"),
              full: img("41216-full.webp"),
              ratio: "1600 / 998",
            },
          ],
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("Interviews", "Интервью") },
            {
              type: "p",
              text: t(
                "I interviewed 8 respondents: freelancers and remote workers.",
                "Опросил 8 респондентов: фрилансеров и удалёнщиков.",
              ),
            },
            {
              type: "image",
              src: img("ce344.webp"),
              full: img("ce344-full.webp"),
              ratio: "1600 / 1186",
            },
            {
              type: "cards",
              cols: 2,
              items: [
                {
                  title: t("User Story 1", "User Story 1"),
                  text: t(
                    "I am looking for a place to work outside home and want to compare coworking spaces by price, location and atmosphere.",
                    "Ищу место для работы вне дома — хочу сравнить коворкинги по цене, локации и обстановке.",
                  ),
                },
                {
                  title: t("User Story 2", "User Story 2"),
                  text: t(
                    "I always go to the same coworking space and want to discover new places to try.",
                    "Хожу в один и тот же коворкинг — хочу находить новые места.",
                  ),
                },
              ],
            },
          ],
        },
        {
          type: "callout",
          lines: [
            t(
              "The task: shorten the path from opening the app to a confirmed booking.",
              "Задача: сократить путь от открытия приложения до подтверждения брони.",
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
            { type: "subtitle", text: t("Hypotheses", "Гипотезы") },
            {
              type: "cards",
              cols: 2,
              items: [
                {
                  title: t("Map", "Карта"),
                  text: t(
                    "Free desks nearby on a map make the choice faster. There is a list too.",
                    "Свободные места рядом на карте — выбор быстрее. Список тоже есть.",
                  ),
                },
                {
                  title: t("Filters", "Фильтры"),
                  text: t(
                    "Only the key parameters, so options are easier to compare.",
                    "Только основные параметры — проще сравнивать.",
                  ),
                },
                {
                  title: t("Price", "Цена"),
                  text: t(
                    "The final price and availability are visible, so there is less uncertainty and fewer drop-offs.",
                    "Итоговая цена и доступность на виду — меньше неопределённости и отказов.",
                  ),
                },
                {
                  title: t("Booking", "Бронирование"),
                  text: t(
                    "2–3 steps, so a booking can be finished on the go.",
                    "2–3 шага — бронь можно завершить на ходу.",
                  ),
                },
              ],
            },
          ],
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("User Flow", "User Flow") },
            {
              type: "p",
              text: t(
                "The flow fixes the shortest path and removes extra steps before booking.",
                "Зафиксировал минимальный путь пользователя и убрал лишние шаги до бронирования.",
              ),
            },
            {
              type: "image",
              src: img("d5b4f.webp"),
              full: img("d5b4f-full.webp"),
              ratio: "1600 / 432",
              framed: "soft",
            },
          ],
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("CJM", "CJM") },
            {
              type: "p",
              text: t(
                "The CJM revealed uncertainty points — where the user loses confidence and may leave.",
                "CJM показал точки неопределённости — где пользователь теряет уверенность и может уйти.",
              ),
            },
            {
              type: "image",
              src: img("c651c.webp"),
              full: img("c651c-full.webp"),
              ratio: "1600 / 626",
            },
          ],
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("Prototype", "Прототип") },
            {
              type: "video",
              src: "/video/remoutly-prototype.mp4",
              poster: img("prototype-poster.webp"),
              ratio: "800 / 482",
            },
          ],
        },
        {
          type: "group",
          blocks: [
            {
              type: "subtitle",
              text: t("Main flow: from entry to confirmation", "Основной флоу: от входа до подтверждения"),
            },
            {
              type: "ps",
              problem: t(
                "Competitors: 5–7 actions, and the price is hidden until the last step.",
                "У конкурентов 5–7 действий, цена скрыта до последнего шага.",
              ),
              solution: t(
                "Three steps: the home screen with the nearest booking, the card with price and availability, and booking. Everything is visible before payment.",
                "Три шага: главный экран с ближайшей бронью, карточка с ценой и доступностью, бронирование. Всё видно до оплаты.",
              ),
            },
            {
              type: "phones",
              bleed: true,
              items: [
                { src: img("04b62.webp"), caption: t("Registration", "Регистрация") },
                { src: img("cc3d8.webp"), caption: t("Home screen", "Главный экран") },
                { src: img("1e34f.webp"), caption: t("Coworking card", "Карточка коворкинга") },
                { src: img("6eec2.webp"), caption: t("Booking", "Бронирование") },
              ],
            },
          ],
        },
        {
          type: "group",
          blocks: [
            {
              type: "subtitle",
              text: t("Map, filters and booking management", "Карта, фильтры и управление бронями"),
            },
            {
              type: "p",
              text: t(
                "The map shows free desks nearby. Filters keep to the basics: date, time and area. The booking calendar and profile handle everything after booking.",
                "Карта показывает свободные места рядом. В фильтрах только основное: дата, время, район. Календарь броней и профиль — для управления после брони.",
              ),
            },
            {
              type: "phones",
              bleed: true,
              items: [
                { src: img("16984.webp"), caption: t("Map", "Карта") },
                { src: img("71a79.webp"), caption: t("Filter", "Фильтр") },
                { src: img("18e42.webp"), caption: t("Booking calendar", "Календарь броней") },
                { src: img("68f1e.webp"), caption: t("Profile", "Профиль") },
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
            "A mobile flow for spontaneous coworking booking, built around speed.",
            "Сценарий мобильного сервиса для спонтанного бронирования коворкингов с фокусом на скорость.",
          ),
        },
        {
          type: "cards",
          cols: 3,
          items: [
            {
              num: "1",
              text: t(
                "The path from entry to booking takes 3 steps.",
                "Путь от входа до брони — 3 шага.",
              ),
            },
            {
              num: "2",
              text: t(
                "Price and availability are visible before payment.",
                "Цена и доступность видны до оплаты.",
              ),
            },
            {
              num: "3",
              text: t(
                "A working prototype backed by a User Flow and a CJM.",
                "Рабочий прототип на основе User Flow и CJM.",
              ),
            },
          ],
        },
        {
          type: "p",
          text: t(
            "Next I would test the prototype with real users: some navigation decisions still rest only on hypotheses from the interviews.",
            "Дальше — проверить прототип на реальных пользователях: часть решений по навигации пока опирается только на гипотезы из интервью.",
          ),
        },
      ],
    },
  ],
};

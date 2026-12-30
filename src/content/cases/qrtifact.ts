import { t } from "@/lib/i18n";
import type { Case } from "../types";

const img = (file: string) => `/img/qrtifact/${file}`;

export const qrtifact: Case = {
  slug: "qrtifact",
  name: "QRtifact",
  subtitle: t("Tourism startup, mobile app for museums", "Стартап в сфере туризма, мобильное приложение для музеев"),
  tags: ["Startup", "B2C", "mobile"],
  title: t(
    "QRtifact — travel-sector startup, a mobile app for museums",
    "QRtifact — travel-sector startup, a mobile app for museums",
  ),
  intro: t(
    "A museum audio guide on your phone. I designed every section of the app, surveyed tourists, built the User Flow and, together with the founder, the CJM.",
    "Аудиогид по музеям в телефоне. Спроектировал все разделы приложения, провёл опрос туристов, собрал User Flow и вместе с фаундером — CJM.",
  ),
  role: t("Product Designer", "Product Designer"),
  team: [t("1 Designer", "1 Designer"), t("2 Developers", "2 Developers"), t("Founder", "Founder")],
  sections: [
    {
      title: t("01 — Context", "01 — Контекст"),
      blocks: [
        {
          type: "p",
          text: t(
            "A classic group tour always works the same way: the guide speaks, the group listens. Everyone pays the same but gets a different experience.",
            "Классическая групповая экскурсия устроена одинаково: гид говорит, группа слушает. Платят все одинаково, а опыт получают разный.",
          ),
        },
        {
          type: "facts",
          items: [
            { value: t("20", "20"), label: t("people in a group", "человек в группе") },
            {
              value: t("4–6", "4–6"),
              label: t("stand next to the guide and hear everything", "стоят рядом с гидом и слышат всё"),
            },
            {
              value: t("5–10", "5–10"),
              label: t("interviews with tourists", "интервью с туристами"),
            },
            { value: t("4", "4"), label: t("key insights", "главных инсайта") },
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
            "What tourists told me in the interviews:",
            "Что рассказали туристы на интервью:",
          ),
        },
        {
          type: "cards",
          cols: 2,
          items: [
            {
              num: "1",
              text: t(
                "“I paid for the tour but didn't hear half of it.” The distance to the guide defines the quality of the experience.",
                "«Я платил за экскурсию, но половину не слышал». Расстояние до гида определяет качество опыта.",
              ),
            },
            {
              num: "2",
              text: t(
                "“I wanted to stay at the painting longer, but everyone moved on.” A group leaves no room for a personal pace.",
                "«Хотел остаться у картины дольше, но все пошли». В группе нет места личному темпу.",
              ),
            },
            {
              num: "3",
              text: t(
                "“The guide spoke monotonously, I tuned out after 10 minutes.” Engagement depends on the delivery, and the delivery depends on the guide's mood.",
                "«Гид говорил монотонно, я отключился через 10 минут». Вовлечённость держится на подаче, а подача зависит от настроения гида.",
              ),
            },
            {
              num: "4",
              text: t(
                "“I wanted to come back to the information at home but couldn't find it.” The experience ends at the museum.",
                "«Хотел вернуться к информации дома, но не нашёл её». Опыт заканчивается в музее.",
              ),
            },
          ],
        },
        {
          type: "callout",
          lines: [
            t(
              "The key problem: cultural content does not reach most visitors the way it should.",
              "Ключевая проблема: культурный контент не доходит до большинства посетителей так, как должен.",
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
            { type: "subtitle", text: t("Prototype", "Прототип") },
            {
              type: "video",
              src: "/video/qrtifact-prototype.mp4",
              poster: img("prototype-poster.webp"),
              ratio: "5 / 4",
              backdrop: "#f9e1e1",
            },
          ],
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("Scenario", "Сценарий") },
            {
              type: "p",
              text: t(
                "A visitor scans the QR code next to an exhibit and listens to the audio guide at their own pace: pause, rewind, details, favorites.",
                "Посетитель сканирует QR-код у экспоната и слушает аудиогид в своём темпе: пауза, перемотка, подробности, избранное.",
              ),
            },
            {
              type: "image",
              src: img("682fe.webp"),
              full: img("682fe-full.webp"),
              ratio: "800 / 482",
              label: t("User Flow", "User Flow"),
              labelSize: "md",
              framed: "rounded",
            },
            {
              type: "image",
              src: img("dfd84.webp"),
              full: img("dfd84-full.webp"),
              ratio: "800 / 652",
              label: t("CJM", "CJM"),
              labelSize: "sm",
              framed: "rounded",
            },
          ],
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("Scan, home and sign-up", "Скан, главная и регистрация") },
            {
              type: "p",
              text: t(
                "Scanning works without signing up — straight to the content. An account is only needed to save favorites.",
                "Скан работает без регистрации — сразу к контенту. Аккаунт нужен, только чтобы сохранять избранное.",
              ),
            },
            {
              type: "phones",
              bleed: true,
              items: [
                { src: img("b6216.webp"), caption: t("QR scan", "Скан QR") },
                { src: img("79fe9.webp"), caption: t("Home", "Главная") },
                { src: img("db894.webp"), caption: t("Home: museums", "Главная: музеи") },
                { src: img("8a48a.webp"), caption: t("Sign-up", "Регистрация") },
                { src: img("380a2.webp"), caption: t("Login", "Вход") },
              ],
            },
          ],
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("Exhibits and the player", "Экспонаты и плеер") },
            {
              type: "ps",
              problem: t(
                "In a group you cannot hear the guide well and cannot keep your own pace.",
                "В группе плохо слышно гида и нельзя идти в своём темпе.",
              ),
              solution: t(
                "The exhibit card: audio first, then text and media. A player with pause, rewind and speed does not distract from the exhibit.",
                "Карточка экспоната: сначала аудио, затем текст и медиа. Плеер с паузой, перемоткой и скоростью не отвлекает от экспоната.",
              ),
            },
            {
              type: "phones",
              bleed: true,
              items: [
                { src: img("75f4e.webp"), caption: t("Exhibit player", "Плеер экспоната") },
                { src: img("a3f2b.webp"), caption: t("Exhibits", "Экспонаты") },
                { src: img("2f01b.webp"), caption: t("Museums", "Музеи") },
                { src: img("6b429.webp"), caption: t("Museum page", "Страница музея") },
                { src: img("a4657.webp"), caption: t("Filters", "Фильтры") },
              ],
            },
          ],
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("Favorites and profile", "Избранное и профиль") },
            {
              type: "ps",
              problem: t(
                "The experience ends at the museum: there is no way to return to what you liked.",
                "Опыт заканчивается в музее: вернуться к тому, что понравилось, нельзя.",
              ),
              solution: t(
                "The “save” button is always at hand, and viewed exhibits stay available after the visit.",
                "Кнопка «сохранить» всегда под рукой, а просмотренные экспонаты доступны и после визита.",
              ),
            },
            {
              type: "phones",
              bleed: true,
              items: [
                { src: img("20bd6.webp"), caption: t("Favorites", "Избранное") },
                { src: img("fcb6e.webp"), caption: t("Actions", "Действия") },
                { src: img("7a607.webp"), caption: t("Profile", "Профиль") },
                { src: img("5b5e3.webp"), caption: t("Language", "Смена языка") },
                { src: img("5ecec.webp"), caption: t("Edit profile", "Редактирование") },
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
          text: t("QRtifact is launched and running.", "QRtifact запущен и работает."),
        },
        {
          type: "p",
          text: t(
            "It was my first project where I owned the entire design process, from research and the CJM to the final screens. Working closely with the founder taught me to balance product thinking and design decisions.",
            "Первый проект, где я отвечал за весь дизайн-процесс: от исследования и CJM до финальных экранов. Работа с фаундером научила балансировать между продуктовым мышлением и дизайн-решениями.",
          ),
        },
        {
          type: "link",
          href: "https://www.qrtifact.uz/",
          text: t(
            "You can explore the project at qrtifact.uz",
            "Ознакомиться с проектом можно по ссылке qrtifact.uz",
          ),
        },
      ],
    },
  ],
};

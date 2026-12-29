import { t } from "@/lib/i18n";
import type { Case } from "../types";

const img = (file: string) => `/img/ipoteka/${file}`;

export const ipotekaBank: Case = {
  slug: "ipoteka-bank",
  name: "Ipoteka Bank",
  subtitle: t("One of the largest banks in Uzbekistan", "Один из крупнейших банков Узбекистана"),
  tags: ["FinTech", "B2C", "mobile/web"],
  title: t(
    "Ipoteka Bank — one of the major banks in Uzbekistan",
    "Ipoteka Bank — one of the major banks in Uzbekistan",
  ),
  intro: t(
    "Ipoteka Bank products, from customer-facing services to internal HR tools. I worked alongside a senior designer and owned UX and UI on my tasks.",
    "Продукты Ipoteka Bank — от клиентских сервисов до внутренних HR-инструментов. Работал в паре со старшим дизайнером, отвечал за UX и UI своих задач.",
  ),
  role: t("Product Designer", "Product Designer"),
  team: [t("2 Designers", "2 Designers")],
  // Кейс целиком под NDA: все разделы скрыты, на сайте видна только вводная часть.
  // Уберите поле, чтобы открыть кейс (тогда же появится и отзыв).
  nda: { visibleSections: 0 },
  quote: {
    type: "quote",
    title: t("Designer Review", "Ревью от дизайнера"),
    paragraphs: [
      t(
        "“I brought Amal on board as a second designer to work on projects I was handling for Ipoteka Bank. Over the course of several months, he helped me with web product design: creating landing pages, responsive page layouts, and interfaces for online bank appointment scheduling.",
        "«Я привлек Амаля в качестве второго дизайнера для работы над задачами, которые выполнял для Ipoteka Bank. В течение нескольких месяцев он помогал мне с дизайном веб-продуктов: создавал лендинги, адаптивные версии страниц и интерфейсы для онлайн-записи в банк.",
      ),
      t(
        "Amal quickly immerses himself in a task and strives to understand its essence rather than just meeting requirements formally. He is quite independent, knows how to ask the right questions, and works confidently with interfaces. He also has solid experience in mobile app design.",
        "Амаль быстро погружается в задачу и старается разобраться в её сути, а не просто выполнить требования формально. Он достаточно самостоятельный, умеет задавать правильные вопросы и уверенно работает с интерфейсами. Также у него есть хороший опыт в дизайне мобильных приложений.",
      ),
      t(
        "I can recommend him as a thoughtful and responsible designer with great potential for growth in a product team.\nAnton  TG@antonchikov\nSenior Product Designer, Ipoteka Bank”",
        "Могу рекомендовать его как вдумчивого и ответственного дизайнера с хорошим потенциалом для развития в продуктовой команде.\nАнтон  TG@antonchikov\nSenior Product Designer, Ipoteka Bank»",
      ),
    ],
  },
  sections: [
    {
      title: t("01 — Context", "01 — Контекст"),
      blocks: [
        {
          type: "p",
          text: t(
            "Tasks came from the senior designer as a problem description. I took each one from user flow to final UI.",
            "Задачи с описанием проблемы приходили от старшего дизайнера. Я вёл их от user flow до финального UI.",
          ),
        },
        {
          type: "facts",
          items: [
            { value: t("2", "2"), label: t("designers on the team", "дизайнера в команде") },
            { value: t("5", "5"), label: t("products in this case", "продуктов в кейсе") },
            { value: t("3", "3"), label: t("services for customers", "сервиса для клиентов") },
            { value: t("2", "2"), label: t("internal tools", "внутренних инструмента") },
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
            "Customers and employees could not get things done online.",
            "Клиенты и сотрудники не могли решить свои задачи онлайн.",
          ),
        },
        {
          type: "cards",
          cols: 2,
          items: [
            {
              title: t("Customers", "Клиенты"),
              text: t(
                "Called the bank with every question and stood in live queues at the branches.",
                "Звонили в банк по каждому вопросу и стояли в живых очередях в филиалах.",
              ),
            },
            {
              title: t("Employees", "Сотрудники"),
              text: t(
                "There was no benefits section and no internal courses on the learning portal.",
                "Раздела с льготами не существовало, внутренних курсов на портале не было.",
              ),
            },
          ],
        },
        {
          type: "callout",
          lines: [
            t(
              "The task: move these scenarios online, on the bank's website and in its internal services.",
              "Задача: закрыть эти сценарии онлайн — на сайте банка и во внутренних сервисах.",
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
            { type: "subtitle", text: t("Credit Products Guide", "Гид по кредитным продуктам") },
            {
              type: "ps",
              problem: t(
                "Buying a car, taking a large loan, saving with a deposit: customers called the bank about each of these.",
                "Купить авто, взять крупный кредит, накопить по вкладу — по каждому вопросу клиенты звонили в банк.",
              ),
              solution: t(
                "A guide in a mobile web form: a person picks a scenario, calculates the terms and applies without a call.",
                "Гид в мобильной веб-форме: человек выбирает сценарий, считает условия на калькуляторе и оставляет заявку без звонка.",
              ),
            },
            {
              type: "flow",
              src: img("2c21a.webp"),
              full: img("2c21a-full.webp"),
              label: t("User Flow", "User Flow"),
            },
            {
              type: "phones",
              bleed: true,
              items: [
                { src: img("3b252.webp"), caption: t("Home", "Главная") },
                { src: img("d688f.webp"), caption: t("Car loan", "Автокредит") },
                { src: img("90320.webp"), caption: t("Mortgage", "Ипотека") },
                { src: img("f3127.webp"), caption: t("Recommendation", "Рекомендация") },
              ],
            },
          ],
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("Digital Queue", "Электронная очередь") },
            {
              type: "ps",
              problem: t(
                "Customers stood in live queues. The bank needed online booking to relieve its branches.",
                "Клиенты стояли в живых очередях. Банку нужна была онлайн-запись, чтобы разгрузить отделения.",
              ),
              solution: t(
                "A booking flow for web and mobile: service → branch on a map → date and time → contact details → SMS confirmation.",
                "Флоу записи для веба и мобильной версии: услуга → филиал на карте → дата и время → контакты → подтверждение по SMS.",
              ),
            },
            {
              type: "gallery",
              bleed: true,
              items: [
                { src: img("a21e2.webp"), caption: t("Service selection", "Выбор услуги") },
                { src: img("b123f.webp"), caption: t("Branch on a map", "Филиал на карте") },
              ],
            },
            {
              type: "phones",
              bleed: true,
              items: [
                { src: img("cedcf.webp"), caption: t("Service selection", "Выбор услуги") },
                { src: img("9730c.webp"), caption: t("Branch list", "Список филиалов") },
              ],
            },
          ],
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("Benefits Cafeteria", "Кафетерий льгот") },
            {
              type: "ps",
              problem: t(
                "The intranet had no employee benefits section, so it was designed from scratch.",
                "Раздела с льготами в интранете не существовало — проектировали с нуля.",
              ),
              solution: t(
                "First mockups assembled with AI let us defend the concept to management before any detailed design. Then I took both packages to final UI.",
                "Первые макеты собрали в нейросети и защитили концепцию перед руководством ещё до отрисовки. Затем я довёл оба пакета до финального UI.",
              ),
            },
            {
              type: "cards",
              cols: 2,
              items: [
                {
                  title: t("Basic Minimum", "Базовый минимум"),
                  text: t(
                    "For every employee, mandatory, paid by the company.",
                    "Для всех сотрудников, отказаться нельзя, оплачивает компания.",
                  ),
                },
                {
                  title: t("Luxury Maximum", "Роскошный максимум"),
                  text: t(
                    "Personal choice, loyalty points, flexible use.",
                    "Персональный выбор, баллы лояльности, гибкое использование.",
                  ),
                },
              ],
            },
            {
              type: "video",
              src: "/video/ipoteka-benefits.mp4",
              poster: img("prototype-poster.webp"),
              ratio: "800 / 455",
              bordered: true,
            },
          ],
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("ESG Website", "ESG-сайт") },
            {
              type: "ps",
              problem: t(
                "The ESG strategy pages were outdated: long paragraphs of text were hard to read.",
                "Страницы об ESG-стратегии устарели: большие абзацы текста было тяжело читать.",
              ),
              solution: t(
                "Several article layouts, a related-articles block and reworked photos, for web and mobile.",
                "Несколько вариантов вёрстки статей, блок переходов на другие статьи и доработанные фотографии — для веба и мобильной версии.",
              ),
            },
            // feaf7 — не стандартный мокап 1600×1040, а композиция под блок devices, поэтому здесь не gallery.
            {
              type: "devices",
              items: [
                { desktop: img("feaf7.webp"), mobile: img("41ac3.webp"), caption: t("ESG Strategy", "ESG-стратегия") },
                { desktop: img("bd1db.webp"), mobile: img("9d62b.webp"), caption: t("Sustainability Report", "Отчёт по устойчивости") },
              ],
            },
          ],
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("Bilimkhona", "Билимхона") },
            {
              type: "ps",
              problem: t(
                "The Bilimkhona portal had no section with internal courses for employees.",
                "На портале Билимхона не было раздела с внутренними курсами для сотрудников.",
              ),
              solution: t(
                "A courses section that follows the structure and style of the live portal, on web and mobile.",
                "Раздел курсов в структуре и стиле действующего портала: веб и мобильная версия.",
              ),
            },
            {
              type: "gallery",
              bleed: true,
              items: [
                { src: img("3a836.webp"), caption: t("Hero", "Первый экран") },
                { src: img("0dff8.webp"), caption: t("Getting access", "Как получить доступ") },
              ],
            },
            {
              type: "phones",
              bleed: true,
              items: [
                { src: img("98e05.webp"), caption: t("Course tracks", "Направления курсов") },
                { src: img("8052f.webp"), caption: t("What to expect", "Что вас ждёт") },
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
          text: t("All five products are live in production.", "Все пять продуктов работают в проде."),
        },
        {
          type: "cards",
          cols: 3,
          items: [
            {
              num: "1",
              text: t(
                "After the queue launched, the share of customers who book online instead of walking in grew.",
                "После запуска очереди выросла доля клиентов, которые записываются онлайн вместо визита без брони.",
              ),
            },
            {
              num: "2",
              text: t(
                "The credit guide runs on the bank's website, the benefits cafeteria on the internal platform.",
                "Гид по кредитам работает на сайте банка, кафетерий льгот — на внутренней платформе.",
              ),
            },
            {
              num: "3",
              text: t(
                "Employees use the Bilimkhona courses section for training.",
                "Раздел курсов Билимхоны сотрудники используют для обучения.",
              ),
            },
          ],
        },
        {
          type: "p",
          text: t("The updated ESG website is live at ", "Обновлённый ESG-сайт доступен по "),
          link: {
            href: "https://www.ipotekabank.uz/ru/about/esg/strategy/",
            text: t("this link", "ссылке"),
          },
        },
        {
          type: "cards",
          cols: 1,
          items: [
            {
              icon: img("56014.svg"),
              text: t(
                "What I took away: calculators with real business logic (interest rates, payments, limits) and defending decisions to management when requirements are incomplete.",
                "Что забрал себе: калькуляторы с реальной бизнес-логикой (проценты, платежи, лимиты) и умение защищать решения перед руководством при неполных требованиях.",
              ),
            },
          ],
        },
      ],
    },
  ],
};

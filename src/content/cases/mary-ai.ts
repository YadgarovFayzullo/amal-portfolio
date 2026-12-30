import { t } from "@/lib/i18n";
import type { Case } from "../types";

const img = (file: string) => `/img/mary-ai/${file}`;

export const maryAi: Case = {
  slug: "mary-ai",
  name: "Mary AI",
  subtitle: t("Restaurant management platform design", "Дизайн платформы управления рестораном"),
  tags: ["FoodTech", "ERP", "B2B", "web"],
  title: t(
    "Mary AI — restaurant management platform design",
    "Mary AI — restaurant management platform design",
  ),
  intro: t(
    "The main requirement was a strong, memorable UI: restaurant software looks dated, and the interface was a way to stand out.",
    "Главное требование — сильный, запоминающийся UI: рынок ресторанного софта визуально устарел, и интерфейс стал способом выделиться.",
  ),
  role: t("Product Designer", "Product Designer"),
  team: [t("1 Designer", "1 Designer"), t("3 Developers", "3 Developers"), t("Manager", "Manager")],
  sections: [
    {
      title: t("01 — Context", "01 — Контекст"),
      blocks: [
        {
          type: "p",
          text: t(
            "Mary AI is a restaurant management SaaS for Uzbekistan and Central Asia. Its key differentiator is a built-in AI assistant.",
            "Mary AI — SaaS-платформа для управления ресторанами в Узбекистане и Центральной Азии. Ключевое отличие — встроенный AI-ассистент.",
          ),
        },
        {
          type: "facts",
          items: [
            { value: t("11", "11"), label: t("modules", "модулей") },
            { value: t("1", "1"), label: t("designer", "дизайнер") },
            { value: t("3", "3"), label: t("developers", "разработчика") },
            {
              value: t("4", "4"),
              label: t(
                "mature competitors: iiko, Clopos, Jowi, NEON ALISA",
                "зрелых конкурента: iiko, Clopos, Jowi, NEON ALISA",
              ),
            },
          ],
        },
        {
          type: "gallery",
          lead: true,
          bleed: true,
          items: [
            { src: img("01dec.webp"), caption: t("Dashboard", "Дашборд") },
            { src: img("b54b0.webp"), caption: t("Sign in", "Вход") },
            { src: img("b8fb2.webp"), caption: t("AI assistant", "AI-ассистент") },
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
            "The market is taken by mature products, and the architecture for 11 modules had to be designed from scratch.",
            "Рынок занят зрелыми продуктами, а архитектуру 11 модулей нужно было спроектировать с нуля.",
          ),
        },
        {
          type: "cards",
          cols: 3,
          items: [
            {
              icon: img("143ca.svg"),
              text: t(
                "Payments are fragmented: cash, cashless, Click, Payme, Uzum — this shapes the POS.",
                "Оплата раздроблена: нал, безнал, Click, Payme, Uzum — это влияет на структуру Кассы.",
              ),
            },
            {
              icon: img("b74d9.svg"),
              text: t(
                "Delivery runs through aggregators (Yandex, Uzum Tezkor) — a different logic for booking and the QR menu.",
                "Доставка идёт через агрегаторы (Yandex, Uzum Tezkor) — другая логика бронирования и QR-меню.",
              ),
            },
            {
              icon: img("33d90.svg"),
              text: t(
                "The product is past MVP: new solutions go into an existing system.",
                "MVP уже пройден: новые решения встраиваются в существующую систему.",
              ),
            },
          ],
        },
        {
          type: "callout",
          lines: [
            t(
              "The task: full-cycle UX/UI where the AI assistant is part of every module.",
              "Задача: полный цикл UX/UI, где AI-ассистент — часть каждого модуля.",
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
              src: "/video/mary-ai-prototype.mp4",
              poster: img("prototype-poster.webp"),
              ratio: "1224 / 796",
              bordered: true,
              wide: true,
            },
          ],
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("POS", "Касса") },
            {
              type: "ps",
              problem: t(
                "Cash flow, reporting and shifts were mixed across different parts of the interface.",
                "Денежный поток, отчётность и смены были смешаны в разных местах интерфейса.",
              ),
              solution: t(
                "Four tabs in one module. Shifts belong to a register, not a branch; the report keeps cash flow apart from calculated profit.",
                "Четыре вкладки в одном модуле. Смены привязаны к кассе, а не к филиалу; в отчёте кассовый поток отделён от расчётной прибыли.",
              ),
            },
            {
              type: "gallery",
              lead: true,
              bleed: true,
              items: [
                { src: img("2c397.webp"), caption: t("Register Report", "Отчёт по кассе") },
                { src: img("67662.webp"), caption: t("Registers", "Кассы") },
                { src: img("c0dc6.webp"), caption: t("Add Transaction", "Добавление транзакции") },
              ],
            },
          ],
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("Warehouse", "Склад") },
            {
              type: "ps",
              problem: t(
                "Inventory could be duplicated between Warehouse and Menu — a risk of data going out of sync.",
                "Остатки могли дублироваться между Складом и Меню — риск рассинхрона данных.",
              ),
              solution: t(
                "Warehouse → Inventory is the single source of truth. An invoice is paid right in its card: the POS transaction is created in the background.",
                "Склад → Остатки — единственный источник правды. Накладная оплачивается прямо в карточке: транзакция в Кассе создаётся в фоне.",
              ),
            },
            {
              type: "gallery",
              lead: true,
              bleed: true,
              items: [
                { src: img("33558.webp"), caption: t("Inventory", "Остатки") },
                { src: img("4d4b5.webp"), caption: t("Warehouses", "Склады") },
                { src: img("de062.webp"), caption: t("Add Write-off", "Добавление списания") },
              ],
            },
          ],
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("Menu", "Меню") },
            {
              type: "ps",
              problem: t(
                "Cost calculation usually lives apart from the dish card, which complicates pricing.",
                "Калькуляция себестоимости обычно живёт отдельно от карточки блюда — это усложняет ценообразование.",
              ),
              solution: t(
                "A “Calculation” tab in the dish drawer: cost, price, margin and markup are calculated as you type.",
                "Вкладка «Калькуляция» в drawer блюда: себестоимость, цена, маржа и наценка считаются по ходу ввода.",
              ),
            },
            {
              type: "gallery",
              lead: true,
              bleed: true,
              items: [
                { src: img("b2ed9.webp"), caption: t("Dishes", "Блюда") },
                { src: img("4b9d7.webp"), caption: t("Categories", "Категории") },
                { src: img("3099e.webp"), caption: t("Ingredients", "Ингредиенты") },
              ],
            },
          ],
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("CRM", "CRM") },
            {
              type: "ps",
              problem: t(
                "Create customer profiles by hand or embed them into existing flows?",
                "Создавать профили клиентов вручную или встроить их в существующие потоки?",
              ),
              solution: t(
                "Customers are created automatically from reservations, POS and pre-orders, deduplicated by phone number. Segments are loyalty levels, with no separate section.",
                "Клиенты создаются автоматически из бронирований, POS и предзаказов, дубли убираются по номеру телефона. Сегменты — уровни лояльности, без отдельного раздела.",
              ),
            },
            {
              type: "gallery",
              lead: true,
              bleed: true,
              items: [
                { src: img("264b8.webp"), caption: t("Customers", "Клиенты") },
                { src: img("3d6c9.webp"), caption: t("Loyalty", "Лояльность") },
                { src: img("fb9b0.webp"), caption: t("Customer History", "История клиента") },
              ],
            },
          ],
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("Table booking", "Бронирование") },
            {
              type: "ps",
              problem: t(
                "Reservations and takeout pre-orders are different processes, yet they are often forced into one table.",
                "Бронь и предзаказ на самовывоз — разные процессы, но их часто сводят в одну таблицу.",
              ),
              solution: t(
                "Two tabs. Reservations: a list plus a floor plan. Pre-orders: a table with statuses New → Preparing → Ready → Picked up.",
                "Две вкладки. Reservations — список и схема зала. Pre-orders — таблица со статусами New → Preparing → Ready → Picked up.",
              ),
            },
            {
              type: "gallery",
              lead: true,
              bleed: true,
              items: [
                { src: img("c1807.webp"), caption: t("Reservations and floor plan", "Брони и схема зала") },
                { src: img("f34cf.webp"), caption: t("New reservation", "Новая бронь") },
                { src: img("ffeff.webp"), caption: t("Walk-in", "Гость без брони") },
              ],
            },
          ],
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("Other modules", "Остальные модули") },
            {
              type: "p",
              text: t(
                "One set of period chips across the platform. The QR menu syncs zones and tables from reservations, and Billing is open to the owner only.",
                "Единые чипы периода по всей платформе. QR-меню берёт зоны и столы из бронирований, а Биллинг доступен только владельцу.",
              ),
            },
            {
              type: "gallery",
              bleed: true,
              items: [
                { src: img("69b15.webp"), caption: t("Reports", "Отчёты") },
                { src: img("3bfab.webp"), caption: t("Employees", "Сотрудники") },
                { src: img("e943a.webp"), caption: t("QR Menu", "QR-меню") },
                { src: img("8ab1f.webp"), caption: t("Settings", "Настройки") },
                { src: img("de287.webp"), caption: t("Branches", "Филиалы") },
                { src: img("f4265.webp"), caption: t("Plans", "Тарифы") },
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
          type: "logoLine",
          logo: img("a2070.webp"),
          text: t(
            "The platform now runs in Friends restaurants.",
            "Сейчас платформа работает в ресторанах Friends.",
          ),
        },
        {
          type: "cards",
          cols: 2,
          items: [
            {
              text: t(
                "11 modules designed with unified logic and shared patterns.",
                "11 модулей спроектированы с единой логикой и общими паттернами.",
              ),
            },
            {
              text: t(
                "Key decisions for POS, Warehouse, Menu, CRM and Table Booking were validated with the product manager.",
                "Ключевые решения по Кассе, Складу, Меню, CRM и Бронированию провалидированы с продактом.",
              ),
            },
          ],
        },
      ],
    },
  ],
};

import { t } from "@/lib/i18n";
import type { Case } from "../types";

const img = (file: string) => `/img/hammersmith/${file}`;

export const hammersmith: Case = {
  slug: "hammersmith",
  name: "Hammersmith",
  subtitle: t("A large CRM system for restaurant chains", "Крупная CRM-система для сетей ресторанов"),
  tags: ["FoodTech", "B2B", "CRM"],
  title: t(
    "Hammersmith — a large CRM system for restaurant chains",
    "Hammersmith — a large CRM system for restaurant chains",
  ),
  intro: t(
    "A CRM and POS for a large restaurant chain: one product for a manager at a desktop and a cashier at a touchscreen.",
    "CRM и POS для крупной сети ресторанов: один продукт для менеджера за десктопом и кассира за тач-экраном.",
  ),
  role: t("Product Designer", "Product Designer"),
  team: [t("Designer", "Designer"), t("Developers", "Developers"), t("Manager", "Manager")],
  sections: [
    {
      title: t("01 — Context", "01 — Контекст"),
      blocks: [
        {
          type: "p",
          text: t(
            "HammerSmith is a restaurant POS and back-office system. A mobile app for guests is being developed in parallel.",
            "HammerSmith — ресторанная POS и back-office система. Параллельно разрабатывается мобильное приложение для гостей.",
          ),
        },
        {
          type: "facts",
          items: [
            { value: t("2", "2"), label: t("modes: manager and cashier", "режима: менеджер и кассир") },
            { value: t("10", "10"), label: t("modules in this case", "модулей в кейсе") },
            { value: t("3", "3"), label: t("visual concepts", "визуальные концепции") },
            { value: t("+3", "+3"), label: t("blocks in progress", "блока в работе") },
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
            "One system, two different ways of working.",
            "Одна система — два разных режима работы.",
          ),
        },
        {
          type: "cards",
          cols: 2,
          items: [
            {
              title: t("Manager", "Менеджер"),
              text: t(
                "Desktop and mouse. Dense screens full of data.",
                "Десктоп и мышь. Плотные экраны с данными.",
              ),
            },
            {
              title: t("Cashier", "Кассир"),
              text: t(
                "Touchscreen. Minimal cognitive load under a stream of guests.",
                "Тач-экран. Минимум когнитивной нагрузки под потоком гостей.",
              ),
            },
          ],
        },
        {
          type: "callout",
          lines: [
            t(
              "The task: not two products, but one system with two layers on a shared component language.",
              "Задача: не два продукта, а одна система с двумя слоями на общем компонентном языке.",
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
            { type: "subtitle", text: t("Visual language", "Визуальный язык") },
            {
              type: "p",
              text: t(
                "I proposed three concepts. The client chose the one that fit the existing development component base best.",
                "Предложил три концепции. Клиент выбрал ту, что лучше ложилась на готовую компонентную базу разработки.",
              ),
            },
            {
              type: "gallery",
              bleed: true,
              items: [
                { src: img("1bce7.webp"), caption: t("Option 1", "1 вариант") },
                { src: img("db94b.webp"), caption: t("Option 2", "2 вариант") },
                { src: img("a8de7.webp"), caption: t("Option 3", "3 вариант") },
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
                "Three service rows before the content: a header with search, category tabs and a full-width banner about dishes without IKPU codes.",
                "Три служебные строки до контента: заголовок с поиском, табы категорий и баннер во всю ширину о блюдах без кода ИКПУ.",
              ),
              solution: t(
                "One row: search and tabs together, the banner became a clickable “17 without IKPU” chip, tabs are sized for a mouse.",
                "Одна строка: поиск и табы вместе, баннер стал кликабельным чипом «17 без ИКПУ», табы рассчитаны на мышь.",
              ),
            },
            {
              type: "gallery",
              lead: true,
              bleed: true,
              items: [
                { src: img("c93c3.webp"), caption: t("Menu", "Меню") },
                { src: img("94550.webp"), caption: t("Dish Editing", "Редактирование блюда") },
                { src: img("550ac.webp"), caption: t("IKPU Codes", "Коды ИКПУ") },
              ],
            },
          ],
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("Orders", "Заказы") },
            {
              type: "ps",
              problem: t(
                "The order builder had one column: dishes were added with “+”, with no visible cart or total.",
                "Конструктор заказа в одну колонку: блюда добавлялись по «+», корзины и итога не было видно.",
              ),
              solution: t(
                "Two panels: the catalog with search on the left, a live cart with the total on the right. Cancelling is a separate dialog with a reason; finished orders get “Repeat order” instead of editing.",
                "Две панели: слева каталог с поиском, справа живая корзина с суммой. Отмена — отдельная модалка с причиной, у завершённых заказов «Повторить заказ» вместо редактирования.",
              ),
            },
            {
              type: "gallery",
              lead: true,
              bleed: true,
              items: [
                { src: img("9a1ba.webp"), caption: t("New order: catalog and cart", "Новый заказ: каталог и корзина") },
                { src: img("5d5f1.webp"), caption: t("Orders", "Заказы") },
                { src: img("ad4ad.webp"), caption: t("Orders Switching", "Заказы переключение") },
              ],
            },
          ],
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("Tables", "Столы") },
            {
              type: "ps",
              problem: t(
                "A hall was created first and named later. Counters did not match the contents, and the same tools lived in two panels.",
                "Зал сначала создавался, потом получал название. Счётчики расходились с содержимым, одни и те же инструменты жили в двух панелях.",
              ),
              solution: t(
                "A naming dialog before creation. A floating toolbar depends on the selection, and object actions are gathered in the properties panel.",
                "Модалка с названием до создания. Плавающий тулбар зависит от выделения, действия с объектом собраны в панели свойств.",
              ),
            },
            {
              type: "gallery",
              lead: true,
              bleed: true,
              items: [
                { src: img("bf291.webp"), caption: t("Hall editor", "Редактор зала") },
                { src: img("edff1.webp"), caption: t("Halls", "Залы") },
                { src: img("5b88d.webp"), caption: t("Adding a Hall", "Добавление зала") },
                { src: img("54807.webp"), caption: t("Adding a Table", "Добавление стола") },
              ],
            },
          ],
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("Customers and waiters", "Клиенты и официанты") },
            {
              type: "p",
              text: t(
                "Customer segments (VIP / Regular / New), summary metrics and a slide panel for a quick look. Waiter calls are split into active and history.",
                "Сегменты клиентов (VIP / Постоянный / Новый), сводные метрики и слайд-панель для быстрого просмотра. Вызовы официантов разделены на активные и историю.",
              ),
            },
            {
              type: "gallery",
              lead: true,
              bleed: true,
              items: [
                { src: img("458d6.webp"), caption: t("Customers", "Клиенты") },
                { src: img("c250b.webp"), caption: t("Customer History", "История клиента") },
                { src: img("7910c.webp"), caption: t("Waiter Calls", "Вызовы официантов") },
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
                "Reviews: a summary with the average rating, a compact table and replies in a slide panel. Plus branches, a QR menu for each branch, dish categories and table reservations.",
                "Отзывы: сводка со средним рейтингом, компактная таблица и ответ в слайд-панели. Плюс филиалы, QR-меню для каждого филиала, категории блюд и бронирование столов.",
              ),
            },
            {
              type: "gallery",
              bleed: true,
              items: [
                { src: img("ab744.webp"), caption: t("Reviews", "Отзывы") },
                { src: img("da368.webp"), caption: t("Branches", "Филиалы") },
                { src: img("dd100.webp"), caption: t("QR Menu", "QR меню") },
                { src: img("779e9.webp"), caption: t("Categories", "Категории") },
                { src: img("60b9f.webp"), caption: t("Reservation", "Бронь") },
                { src: img("b708e.webp"), caption: t("Adding a Reservation", "Добавление брони") },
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
            "Three solutions became patterns for the whole system.",
            "Три решения закреплены как паттерны для всей системы.",
          ),
        },
        {
          type: "cards",
          cols: 3,
          items: [
            {
              num: "1",
              text: t(
                "Naming dialogs instead of “create first, name later”.",
                "Модалки с названием вместо «сначала создать, потом назвать».",
              ),
            },
            {
              num: "2",
              text: t(
                "Floating property panels instead of static ones.",
                "Плавающие панели свойств вместо статичных.",
              ),
            },
            {
              num: "3",
              text: t(
                "Canvas tools and object tools are kept apart.",
                "Инструменты холста и объекта разделены.",
              ),
            },
          ],
        },
        {
          type: "p",
          text: t(
            "This case covers less than half of the work. HR, Warehouse and Security are now at the requirements and design stage.",
            "В кейсе меньше половины работы. Кадры, Склад и Охрана сейчас на стадии уточнения требований и дизайн-решений.",
          ),
        },
      ],
    },
  ],
};

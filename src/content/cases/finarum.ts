import { t } from "@/lib/i18n";
import type { Case } from "../types";

const img = (file: string) => `/img/finarum/${file}`;

export const finarum: Case = {
  slug: "finarum",
  name: "Finarum",
  subtitle: t("ERP and POS systems for dentistry", "ERP и POS системы для стоматологии"),
  tags: ["MedTech", "B2B", "ERP / POS"],
  title: t("Finarum — ERP and POS systems for dentistry", "Finarum — ERP and POS systems for dentistry"),
  intro: t(
    "The mobile adaptation of an ERP for dental clinics: patient card, treatment and appointments, prescriptions and media, finances. I worked alongside another designer.",
    "Мобильная адаптация ERP для стоматологий: карточка пациента, лечение и приёмы, рецепты и медиа, финансы. Работал в паре с ещё одним дизайнером.",
  ),
  role: t("Product Designer", "Product Designer"),
  team: [t("2 Designers", "2 Designers"), t("Developers", "Developers"), t("Manager", "Manager")],
  sections: [
    {
      title: t("01 — Context", "01 — Контекст"),
      blocks: [
        {
          type: "p",
          text: t(
            "Dental clinics were running an outdated ERP and a separate POS system built on Odoo. There was no mobile version.",
            "Стоматологические клиники работали в устаревшей ERP и отдельной POS-системе на Odoo. Мобильной версии не было.",
          ),
        },
        {
          type: "p",
          text: t(
            "Requirements came from client interviews and an analysis of the existing system. The design system is the team's; the module screens are mine.",
            "Требования — из интервью с клиентом и анализа существующей системы. Дизайн-система командная, экраны модулей — мои.",
          ),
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
            "Two mismatched systems, and desktop only.",
            "Две несогласованные системы и только десктоп.",
          ),
        },
        {
          type: "cards",
          cols: 2,
          items: [
            {
              title: t("ERP", "ERP"),
              text: t(
                "Desktop only: a doctor had to switch between sections to see everything about a patient.",
                "Только десктоп: врач переключался между разделами, чтобы увидеть всё о пациенте.",
              ),
            },
            {
              title: t("POS on Odoo", "POS на Odoo"),
              text: t(
                "Looked nothing like the ERP and duplicated its data.",
                "Визуально не совпадала с ERP и дублировала данные.",
              ),
            },
          ],
        },
        {
          type: "facts",
          items: [
            {
              value: t("¼", "¼"),
              label: t("of the POS screen taken by the on-screen keyboard", "экрана POS занимала экранная клавиатура"),
            },
            {
              value: t("2", "2"),
              label: t("order history sections instead of one", "раздела с историей заказов вместо одного"),
            },
          ],
        },
        {
          type: "callout",
          lines: [
            t(
              "The task: redesign the system for mobile, unify the visual language and simplify the key workflows.",
              "Задача: перепроектировать систему под мобильные устройства, объединить визуальный язык и упростить ключевые сценарии.",
            ),
          ],
        },
      ],
    },
    {
      title: t("03 — Solution", "03 — Решение"),
      blocks: [
        {
          type: "p",
          text: t(
            "Full-cycle UX/UI, from information architecture to interactive prototypes, in tandem with the product manager.",
            "Полный цикл UX/UI: от информационной архитектуры до интерактивных прототипов, в связке с продакт-менеджером.",
          ),
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("Prototype", "Прототип") },
            {
              type: "video",
              src: "/video/finarum-prototype.mp4",
              poster: "/img/finarum/prototype-poster.webp",
              ratio: "5 / 4",
              backdrop: "#e8f3ff",
            },
          ],
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("Patient card", "Карточка пациента") },
            {
              type: "ps",
              problem: t(
                "Patient data lived in different sections of the desktop system.",
                "Данные о пациенте — в разных разделах десктопной системы.",
              ),
              solution: t(
                "Treatment, finances, prescriptions and media live in one card, available from a phone.",
                "Лечение, финансы, рецепты и медиа собраны в одной карточке и доступны с телефона.",
              ),
            },
            {
              type: "phones",
              bleed: true,
              items: [
                { src: img("6d23a.webp"), caption: t("Patients", "Пациенты") },
                { src: img("fea1e.webp"), caption: t("Search", "Поиск") },
                { src: img("13944.webp"), caption: t("New patient", "Новый пациент") },
                { src: img("c1b81.webp"), caption: t("Overview", "Обзор") },
              ],
            },
          ],
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("Treatment and appointments", "Лечение и приёмы") },
            {
              type: "p",
              text: t(
                "The schedule, the visit card and the treatment history — no desktop needed.",
                "Расписание, карточка визита и история лечения — без десктопа.",
              ),
            },
            {
              type: "phones",
              bleed: true,
              items: [
                { src: img("16177.webp"), caption: t("Appointments", "Приёмы") },
                { src: img("6cf21.webp"), caption: t("Treatment", "Лечение") },
                { src: img("e6c0d.webp"), caption: t("Procedures", "Процедуры") },
              ],
            },
          ],
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("Prescriptions and media", "Рецепты и медиа") },
            {
              type: "p",
              text: t(
                "Prescriptions and patient media — X-rays, photos — right in the card.",
                "Рецепты и медиа пациента — рентген, снимки — прямо в карточке.",
              ),
            },
            {
              type: "phones",
              bleed: true,
              items: [
                { src: img("7d4d5.webp"), caption: t("Prescriptions", "Рецепты") },
                { src: img("4bff5.webp"), caption: t("Prescription", "Рецепт") },
                { src: img("09480.webp"), caption: t("Media", "Медиа") },
              ],
            },
          ],
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("Finances and cashier", "Финансы и касса") },
            {
              type: "p",
              text: t(
                "Invoices and payments are visible from a phone. The cashier follows the local payment methods: cash, bank transfer, Click, Payme, Uzum.",
                "Счета и платежи видны с телефона. Касса учитывает местные способы оплаты: нал, безнал, Click, Payme, Uzum.",
              ),
            },
            {
              type: "phones",
              bleed: true,
              items: [
                { src: img("35fa5.webp"), caption: t("Finances", "Финансы") },
                { src: img("81a12.webp"), caption: t("Cashier", "Касса") },
                { src: img("6f5ce.webp"), caption: t("Invoice", "Счёт") },
                { src: img("bb7be.webp"), caption: t("Payment", "Оплата") },
              ],
            },
          ],
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("POS: main screen", "POS: главный экран") },
            {
              type: "ps",
              problem: t(
                "In the Odoo version the on-screen keyboard left almost no room for products.",
                "В версии на Odoo экранная клавиатура почти не оставляла места для товаров.",
              ),
              solution: t(
                "Rebuilt from scratch without it: the cashier sees the items right away and adds them faster.",
                "С нуля и без неё: кассир сразу видит позиции и быстрее их добавляет.",
              ),
            },
            {
              type: "wide",
              items: [
                { src: img("8cd27.webp"), caption: t("Before", "До") },
                { src: img("428df.webp"), caption: t("After", "После") },
              ],
            },
          ],
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("POS: clients, payment, history", "POS: клиенты, оплата, история") },
            {
              type: "ps",
              problem: t(
                "Order history was split into two sections — the cashier did not always know where to look.",
                "История заказов делилась на два раздела — кассир не всегда понимал, куда смотреть.",
              ),
              solution: t(
                "All clients on one screen, an updated payment flow and a single order history.",
                "Все клиенты на одном экране, обновлённая оплата и единая история заказов.",
              ),
            },
            {
              type: "wide",
              items: [
                { src: img("fe954.webp"), caption: t("All clients", "Все клиенты") },
                { src: img("de3b1.webp"), caption: t("Payment", "Оплата") },
                { src: img("95db5.webp"), caption: t("Order history", "История заказов") },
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
            "The doctor works with a patient from a phone, the cashier — in a POS with nothing extra.",
            "Врач работает с пациентом с телефона, кассир — в POS без лишнего.",
          ),
        },
        {
          type: "cards",
          cols: 3,
          items: [
            {
              num: "1",
              text: t(
                "Mobile ERP: from the patient card to finances.",
                "Мобильная ERP: от карточки пациента до финансов.",
              ),
            },
            {
              num: "2",
              text: t(
                "A POS built from scratch, with no on-screen keyboard.",
                "POS с нуля, без экранной клавиатуры.",
              ),
            },
            {
              num: "3",
              text: t(
                "Clients, payment and order history in a single workflow.",
                "Клиенты, оплата и история заказов — в одном сценарии.",
              ),
            },
          ],
        },
      ],
    },
  ],
};

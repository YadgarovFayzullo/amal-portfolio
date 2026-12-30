import { t } from "@/lib/i18n";
import type { Case } from "../types";

const img = (file: string) => `/img/uzum-bank/${file}`;
const bulb = img("5f14f.svg");

export const uzumBank: Case = {
  slug: "uzum-bank",
  name: "Uzum Bank",
  subtitle: t(
    "How I reimagined the filter analysis flow of a major bank",
    "Как я переосмыслил сценарий анализа фильтров крупного банка",
  ),
  tags: ["FinTech", "B2C", "mobile"],
  title: t(
    "Uzum Bank — how I Rethought a Major Bank's Filter Analysis Scenario",
    "Uzum Bank — how I Rethought a Major Bank's Filter Analysis Scenario",
  ),
  intro: t(
    "A redesign of transaction filtering at Uzum Bank: from 8 interviews to a prototype with a filter and a spending and income chart.",
    "Редизайн фильтрации транзакций в Uzum Bank: от 8 интервью до прототипа с фильтром и диаграммой расходов и доходов.",
  ),
  role: t("Product Designer", "Product Designer"),
  team: [t("Designer", "Designer"), t("Mentor", "Mentor")],
  sections: [
    {
      title: t("01 — Context", "01 — Контекст"),
      blocks: [
        {
          type: "p",
          text: t(
            "Uzum Bank is one of the largest online banks in Uzbekistan. In the app, transactions can only be sorted by date — there are no categories or amounts.",
            "Uzum Bank — один из крупнейших онлайн-банков Узбекистана. В приложении транзакции можно отсортировать только по дате — без категорий и сумм.",
          ),
        },
        {
          type: "facts",
          items: [
            { value: t("8", "8"), label: t("user interviews", "интервью с пользователями") },
            { value: t("3", "3"), label: t("banks benchmarked", "банка в бенчмарке") },
            { value: t("2–5", "2–5"), label: t("minutes to find one transaction", "минут на поиск одной транзакции") },
            { value: t("3", "3"), label: t("solutions in the final", "решения в финале") },
          ],
        },
        {
          type: "cards",
          cols: 2,
          items: [
            {
              icon: bulb,
              title: t("Business goals", "Бизнес-цели"),
              list: [
                t("Retain users", "Удержать пользователей"),
                t("Increase product value", "Повысить ценность продукта"),
                t("Improve NPS", "Улучшить NPS"),
              ],
            },
            {
              icon: bulb,
              title: t("User goals", "Пользовательские цели"),
              list: [
                t("Quickly find a transaction", "Быстро найти транзакцию"),
                t("Control the budget", "Контролировать бюджет"),
                t("Compare periods", "Сравнивать периоды"),
              ],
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
            "Users cannot see the structure of their spending or quickly find a payment.",
            "Пользователь не видит структуру трат и не может быстро найти платёж.",
          ),
        },
        {
          type: "p",
          text: t(
            "8 qualitative interviews: how people analyze their spending and what stops them from doing it in the app.",
            "8 качественных интервью: как люди анализируют траты и что мешает делать это в приложении.",
          ),
        },
        {
          type: "image",
          src: img("00d56.webp"),
          full: img("00d56-full.webp"),
          ratio: "1600 / 876",
          label: t("User segments", "Сегменты пользователей"),
          labelSize: "sm",
        },
        {
          type: "cards",
          cols: 3,
          items: [
            {
              num: "1",
              text: t(
                "Excel and notes instead of the bank: the app does not cover the task.",
                "Excel и заметки вместо банка: приложение не закрывает задачу.",
              ),
            },
            {
              num: "2",
              text: t(
                "2–5 minutes to find one transaction when there are many operations.",
                "2–5 минут на поиск одной транзакции, когда операций много.",
              ),
            },
            {
              num: "3",
              text: t(
                "People want a total for a period, not a list.",
                "Нужна сумма за период, а не список.",
              ),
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
            { type: "subtitle", text: t("Best practices", "Лучшие практики") },
            {
              type: "p",
              text: t(
                "In Sber, T-Bank and VTB filtering is a separate flow with icon categories, a calendar for the period and visualization. I adapted these patterns for Uzum Bank.",
                "В Сбере, Т-Банке и ВТБ фильтрация — отдельный сценарий: категории с иконками, календарь для периода, визуализация. Адаптировал эти паттерны под Uzum Bank.",
              ),
            },
            {
              type: "image",
              src: img("734d9.webp"),
              full: img("734d9-full.webp"),
              ratio: "1600 / 1747",
            },
          ],
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("Prioritization", "Приоритизация") },
            {
              type: "p",
              text: t(
                "Hypotheses were scored with ICE: Impact · Confidence · Ease. The three with the best value-to-complexity ratio made the final.",
                "Оценил гипотезы по ICE: Impact · Confidence · Ease. В финал вошли три с лучшим соотношением ценности к сложности.",
              ),
            },
            {
              type: "image",
              src: img("bc3d1.webp"),
              full: img("bc3d1-full.webp"),
              ratio: "1600 / 867",
            },
            {
              type: "callout",
              lines: [
                t(
                  "ICE: spending and income chart — 1.5, transaction categories — 1.5, advanced filter — 3.",
                  "ICE: диаграмма расходов и доходов — 1.5, категории транзакций — 1.5, расширенный фильтр — 3.",
                ),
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
                "Before designing, I mapped the path: open the filters, apply the parameters, see the result.",
                "До дизайна прописал путь: открыть фильтры, применить параметры, увидеть результат.",
              ),
            },
            {
              type: "image",
              src: img("0ed22.webp"),
              full: img("0ed22-full.webp"),
              ratio: "1600 / 574",
              framed: "rounded",
            },
          ],
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("Prototype", "Прототип") },
            {
              type: "video",
              src: "/video/uzum-bank.mp4",
              poster: "/img/ui/uzum-filters/film-poster.webp",
              ratio: "5 / 4",
              backdrop: "#e6dcfd",
            },
          ],
        },
        {
          type: "group",
          blocks: [
            { type: "subtitle", text: t("Before and after", "До и после") },
            {
              type: "ps",
              problem: t(
                "One long list of operations and a filter by date only.",
                "Сплошной список операций и фильтр только по дате.",
              ),
              solution: t(
                "Income and expense totals above the list, a category on every operation, and a filter by type, period, category and amount.",
                "Итоги доходов и расходов над списком, категория у каждой операции и фильтр по типу, периоду, категории и сумме.",
              ),
            },
            {
              type: "phones",
              bleed: true,
              items: [
                { src: img("cdcdc.webp"), caption: t("Before: history", "До: история") },
                { src: img("88cad.webp"), caption: t("After: history", "После: история") },
                { src: img("5f3c0.webp"), caption: t("Before: filter", "До: фильтр") },
                { src: img("834e9.webp"), caption: t("After: filter", "После: фильтр") },
              ],
            },
          ],
        },
        {
          type: "group",
          blocks: [
            {
              type: "subtitle",
              text: t("Spending and income chart", "Диаграмма расходов и доходов"),
            },
            {
              type: "p",
              text: t(
                "An income / expenses switch, the total for the period and the share of each category.",
                "Переключатель доходов и расходов, сумма за период и доли категорий.",
              ),
            },
            {
              type: "phones",
              bleed: true,
              items: [
                { src: img("a0fd9.webp"), caption: t("Income", "Доходы") },
                // тот же экран, что f49b5, но со статус-баром, как у соседних
                { src: img("8769c.webp"), caption: t("Expenses", "Расходы") },
                { src: img("e58da.webp"), caption: t("Empty state", "Пустое состояние") },
              ],
            },
          ],
        },
        {
          type: "group",
          blocks: [
            {
              type: "subtitle",
              text: t("Categories and advanced filter", "Категории и расширенный фильтр"),
            },
            {
              type: "phones",
              bleed: true,
              items: [
                { src: img("93c15.webp"), caption: t("Filter", "Фильтр") },
                { src: img("10694.webp"), caption: t("Period", "Период") },
                { src: img("1e067.webp"), caption: t("Categories", "Категории") },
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
            "Three designers went through the prototype: the navigation is clear, the structure is logical.",
            "Прототип прошли 3 дизайнера: навигация понятна, структура логична.",
          ),
        },
        {
          type: "p",
          text: t("If the product had launched, I would measure:", "Если бы продукт запустился, я бы измерял:"),
        },
        {
          type: "cards",
          cols: 3,
          items: [
            {
              num: "1",
              text: t(
                "Transaction search time. Hypothesis: from 2–5 minutes down to 30–60 seconds.",
                "Время поиска транзакции. Гипотеза: с 2–5 минут до 30–60 секунд.",
              ),
            },
            {
              num: "2",
              text: t(
                "Share of users applying filters. Target: 20–30% of active sessions.",
                "Долю пользователей с фильтрами. Цель: 20–30% активных сессий.",
              ),
            },
            {
              num: "3",
              text: t(
                "Churn to third-party apps: Excel and notes.",
                "Отток в сторонние приложения: Excel и заметки.",
              ),
            },
          ],
        },
        {
          type: "p",
          text: t(
            "Without the interviews I would have made just “pretty filters”. Next: spending limits, extended categories and testing with real users.",
            "Без интервью получились бы только «красивые фильтры». Дальше — лимиты на расходы, расширенные категории и тесты на реальных пользователях.",
          ),
        },
      ],
    },
  ],
};

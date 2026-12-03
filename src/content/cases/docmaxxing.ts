import { t, type Text } from "@/lib/i18n";
import type { Block, Case } from "../types";

const img = (file: string) => `/img/docmaxxing/${file}.webp`;

/** Скриншот 1800×1125 с подписью сверху. */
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
    "DocMaxxing helps students check a text for signs of AI, rewrite it to sound human, format it and hand it in. I took a working product that programmers had built without a designer and, together with Claude, rebuilt its interface: UX first, then the visual style, then a separate landing page.",
    "DocMaxxing помогает студентам проверить текст на признаки ИИ, переписать его «по-человечески», оформить и сдать работу. Я взял работающий продукт, который собрали программисты без дизайнера, и вместе с Claude пересобрал его интерфейс: сначала UX, потом визуальный стиль, потом отдельный лендинг.",
  ),
  role: t("Product Designer", "Product Designer"),
  team: [t("Designer", "Designer"), t("Developers", "Developers"), t("Claude", "Claude")],
  sections: [
    {
      title: t("01 — Starting point", "01 — Исходная точка"),
      blocks: [
        {
          type: "cards",
          cols: 2,
          items: [
            { title: t("5 weeks", "5 недель"), text: t("Oct 22 — Nov 24, 2026", "22 окт. — 24 нояб. 2026") },
            { title: t("20+", "20+"), text: t("screens and states", "экранов и состояний") },
            { title: t("170+", "170+"), text: t("iterations with Claude", "итераций с Claude") },
            { title: t("2 themes", "2 темы"), text: t("light and dark", "светлая и тёмная") },
          ],
        },
        {
          type: "p",
          text: t(
            "The product already worked and made money, but the interface had been put together by the programmers themselves. The features were there, the logic for the user was not.",
            "Продукт уже работал и приносил деньги, но интерфейс собирали сами программисты. Функции были, а логики для пользователя не было.",
          ),
        },
        {
          type: "list",
          items: [
            t(
              "A dark screen with a blue accent and a dozen ungrouped items in the sidebar.",
              "Тёмный экран с синим акцентом и десятком пунктов в сайдбаре без группировки.",
            ),
            t(
              "The price in credits is visible before the value: “Cost 25 → 12 Credits” right above the field.",
              "Цена в кредитах видна раньше, чем польза: «Cost 25 → 12 Credits» прямо над полем.",
            ),
            t(
              "Native “Choose File” buttons, neighbouring tools look different.",
              "Нативные кнопки «Choose File», разный вид у соседних инструментов.",
            ),
            t(
              "While the service processes the text, the user sees only a spinner.",
              "Пока сервис обрабатывает текст, пользователь видит только крутящийся кружок.",
            ),
          ],
        },
        shot(
          "before-humanizer",
          t(
            "Before — Humanizer: a field, a “Paste text / File” switch and the price in credits",
            "Было — Humanizer: поле, переключатель «Paste text / File» и цена в кредитах",
          ),
        ),
        shot(
          "before-turnitin",
          t(
            "Before — Turnitin check: the first thing the user sees is 300 credits per upload",
            "Было — проверка Turnitin: первое, что видит пользователь, — 300 кредитов за загрузку",
          ),
        ),
      ],
    },
    {
      title: t("02 — Moved the site locally and started with UX", "02 — Перенёс сайт локально и начал с UX"),
      blocks: [
        {
          type: "p",
          text: t(
            "Together with Claude I moved the interface into a local prototype: one HTML file, mock data, a state switcher. We didn’t touch the visuals yet — first we fixed the logic on the old interface.",
            "Вместе с Claude я перенёс интерфейс в локальный прототип: один HTML-файл, моковые данные, переключатель состояний. Визуал пока не трогали, сначала чинили логику на старом интерфейсе.",
          ),
        },
        {
          type: "list",
          items: [
            t(
              "Grouped the navigation by task: Check & improve, Write, Format & review.",
              "Сгруппировал навигацию по задачам: Check & improve, Write, Format & review.",
            ),
            t(
              "Linked the tools into one flow: check for AI → rewrite → check again.",
              "Связал инструменты в один сценарий: проверить на ИИ → переписать → проверить ещё раз.",
            ),
            t(
              "Moved price and limits from the centre of the screen to a calm counter at the top.",
              "Перенёс цену и лимиты из центра экрана в спокойный счётчик сверху.",
            ),
            t(
              "Worked out empty states, errors, limits and the first launch.",
              "Продумал пустые состояния, ошибки, лимиты и первый запуск.",
            ),
          ],
        },
        {
          type: "p",
          text: t(
            "This way every decision could be tried right away instead of being discussed in words.",
            "Так каждое решение можно было сразу «потрогать», а не обсуждать на словах.",
          ),
        },
      ],
    },
    {
      title: t("03 — Found the style in Figma", "03 — Нашёл стилистику в Figma"),
      blocks: [
        {
          type: "p",
          text: t(
            "Once the flows settled, I drew several key screens in Figma: the dashboard, Humanizer, the detector, pricing. The goal wasn’t to draw everything but to define the language: typography, radii, density, the accent colour and how cards behave.",
            "Когда сценарии устоялись, я отрисовал в Figma несколько ключевых экранов: дашборд, Humanizer, детектор, тарифы. Задача была не нарисовать всё, а определить язык: типографику, радиусы, плотность, цвет акцента и как ведут себя карточки.",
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
      title: t("04 — Made the new UI the main one", "04 — Сделал новый UI основным"),
      blocks: [
        {
          type: "p",
          text: t(
            "Then I loaded the ready-made HeroUI design system and my Figma screens into Claude. Based on them we moved the whole prototype to the new interface: colour tokens, light and dark themes, Lucide and Solar icons, unified fields, buttons and tabs.",
            "Дальше я загрузил в Claude готовую дизайн-систему HeroUI и свои экраны из Figma. По ним мы перевели весь прототип на новый интерфейс: токены цветов, светлая и тёмная темы, иконки Lucide и Solar, единые поля, кнопки и вкладки.",
          ),
        },
        shot(
          "after-humanizer",
          t(
            "After — Humanizer: source and result side by side, changed sentences highlighted in green",
            "Стало — Humanizer: исходник и результат рядом, изменённые предложения подсвечены зелёным",
          ),
        ),
        shot(
          "after-detector",
          t(
            "After — the detector shows exactly which sentences look like AI and offers to rewrite them",
            "Стало — детектор показывает, какие именно предложения похожи на ИИ, и сразу предлагает их переписать",
          ),
        ),
      ],
    },
    {
      title: t("05 — Polishing the details", "05 — Шлифовка мелочей"),
      blocks: [
        {
          type: "p",
          text: t(
            "The longest part. There were a lot of small fixes, and they are what made the product feel whole. A few examples:",
            "Самая длинная часть. Мелких правок было очень много, и именно они сделали продукт цельным. Несколько примеров:",
          ),
        },
        {
          type: "cards",
          cols: 2,
          items: [
            {
              title: t("Waiting without a spinner", "Ожидание без кружка"),
              text: t(
                "The backend can’t stream text, so while processing a highlight runs over the source and a progress bar fills at the top right.",
                "Бэкенд не умеет отдавать текст потоком, поэтому пока идёт обработка, по исходнику бежит подсветка, а справа сверху заполняется полоса с процентом.",
              ),
            },
            {
              title: t("Full-screen tool", "Окно на весь экран"),
              text: t(
                "Removed the welcome block from the dashboard: the tool opens right away, Humanizer and detector got wider and taller.",
                "Убрал приветственный блок с дашборда: инструмент открывается сразу, окна Humanizer и детектора стали шире и выше.",
              ),
            },
            {
              title: t("Headings in text", "Заголовки в тексте"),
              text: t(
                "Headings and lists survive pasting from Word and Google Docs — and stay in the result.",
                "При вставке из Word и Google Docs сохраняются заголовки и списки, и в результате тоже.",
              ),
            },
            {
              title: t("File upload", "Загрузка файла"),
              text: t(
                "One upload pattern across all tools instead of native “Choose File”.",
                "Один и тот же способ загрузки во всех инструментах вместо нативных «Choose File».",
              ),
            },
            {
              title: t("Page weight", "Вес страницы"),
              text: t(
                "Moved landing screenshots out of the code: 1.47 MB → 0.85 MB.",
                "Вынес скриншоты лендинга из кода: 1,47 МБ → 0,85 МБ.",
              ),
            },
            {
              title: t("Referral contest", "Конкурс рефералов"),
              text: t(
                "A $2,500 giveaway banner, a dashboard card and a rules page.",
                "Полоса розыгрыша $2,500, карточка на дашборде и страница правил.",
              ),
            },
          ],
        },
        shot(
          "after-wait",
          t(
            "Waiting in Humanizer: the current sentence is highlighted, processed ones are dimmed, progress at the top right",
            "Ожидание в Humanizer: текущее предложение подсвечено, обработанное приглушено, полоса прогресса справа сверху",
          ),
        ),
      ],
    },
    {
      title: t("06 — A separate landing page", "06 — Отдельный лендинг"),
      blocks: [
        {
          type: "p",
          text: t(
            "As the last step, Claude and I built the landing page. The key thing on it is a free tool right in the first screen: three tries without sign-up, so people see the result before being asked to pay. Below — the tools block, pricing, FAQ, the giveaway banner and the blog.",
            "Последним шагом с Claude собрали лендинг. Главное на нём — бесплатный инструмент прямо в первом экране: три попытки без регистрации, чтобы человек увидел результат до того, как его попросят заплатить. Ниже — блок инструментов, тарифы, FAQ, полоса розыгрыша и блог.",
          ),
        },
        shot(
          "before-pricing",
          t(
            "Before — getting to know the product started with pricing in credits",
            "Было — знакомство с продуктом начиналось с тарифов в кредитах",
          ),
        ),
        shot(
          "after-landing",
          t(
            "After — it starts with a free try: “2 of 3 tries left”",
            "Стало — с бесплатной попытки: «2 of 3 tries left»",
          ),
        ),
      ],
    },
    {
      title: t("07 — Result", "07 — Итог"),
      blocks: [
        {
          type: "p",
          text: t(
            "The product no longer looks like an internal admin panel: the user’s path got short, the tools are connected, and waiting and limits no longer scare people away.",
            "Продукт перестал выглядеть как внутренняя админка: путь пользователя стал коротким, инструменты связаны между собой, а ожидание и лимиты больше не отпугивают.",
          ),
        },
        { type: "subtitle", text: t("What I took away", "Что я вынес") },
        {
          type: "list",
          items: [
            t(
              "Starting with UX on the old interface is faster than drawing a new one right away: the logic is tested in a live prototype.",
              "Начинать с UX на старом интерфейсе быстрее, чем сразу рисовать новый: логика проверяется в живом прототипе.",
            ),
            t(
              "A couple of Figma screens is enough to set the style; the design system and Claude carry the rest into code.",
              "Пары экранов в Figma достаточно, чтобы задать стиль; остальное дизайн-система и Claude доводят до кода.",
            ),
            t(
              "Backend limits are design material too: the waiting highlight came from the fact that text can’t be streamed.",
              "Ограничения бэкенда — тоже материал для дизайна: подсветка при ожидании родилась из того, что текст нельзя отдавать потоком.",
            ),
          ],
        },
        {
          type: "link",
          href: "https://docmaxxing-prototype.vercel.app",
          text: t("Open the prototype", "Открыть прототип"),
        },
      ],
    },
  ],
};

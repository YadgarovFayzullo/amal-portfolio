import type { Case, CaseSlug } from "../types";
import { docmaxxing } from "./docmaxxing";
import { finarum } from "./finarum";
import { hammersmith } from "./hammersmith";
import { ipotekaBank } from "./ipoteka-bank";
import { maryAi } from "./mary-ai";
import { qrtifact } from "./qrtifact";
import { remoutly } from "./remoutly";

/**
 * Порядок кейсов на сайте и в навигации «предыдущий / следующий».
 * Uzum Bank показывается в блоке UI-работ (content/ui-works.ts); длинный разбор лежит в ./uzum-bank.ts и на сайт не выводится.
 */
export const cases: Case[] = [docmaxxing, maryAi, finarum, ipotekaBank, hammersmith, qrtifact, remoutly];

/** Сколько карточек видно на главной до «Показать все проекты»: одна во всю ширину и два ряда по две. */
export const featuredCount = 5;

export const getCase = (slug: string) => cases.find((item) => item.slug === slug);

export function getNeighbours(slug: CaseSlug) {
  const index = cases.findIndex((item) => item.slug === slug);
  return { prev: cases[index - 1], next: cases[index + 1] };
}

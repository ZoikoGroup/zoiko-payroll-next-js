import {
  cancellationFaqs,
  categoryBlocks,
} from "./EveryPricingQuestionOrganizedSection";
import { topQuestions } from "./TopQuestionsSection";

export type PricingFaqResult = {
  question: string;
  answer: string;
  category: string;
};

/** Every question on the page; the first copy wins where sections repeat one. */
const entries: PricingFaqResult[] = [];
for (const { category, items } of [
  { category: "Top questions", items: topQuestions },
  ...categoryBlocks.map((block) => ({
    category: block.categoryTitle,
    items: block.questions,
  })),
  { category: "Cancellation & renewal", items: cancellationFaqs },
]) {
  for (const { question, answer } of items) {
    if (entries.some((entry) => entry.question === question)) continue;
    entries.push({ question, answer, category });
  }
}

/** Trims common endings so "taxes" finds "tax" and "currencies" finds "currency". */
function stem(word: string) {
  if (word.length <= 3) return word;
  return word.replace(/(ies|y)$/, "").replace(/(?<=x|ch|sh)es$|s$/, "");
}

/** Every word must appear in the question, answer or category; question matches come first. */
export function searchPricingFaq(query: string) {
  const words = (query.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []).map(stem);
  if (words.length === 0) return [];

  const matches = (text: string) =>
    words.every((word) => text.toLowerCase().includes(word));

  return entries
    .filter((entry) =>
      matches(`${entry.question} ${entry.answer} ${entry.category}`),
    )
    .sort((a, b) => Number(matches(b.question)) - Number(matches(a.question)));
}

export function pricingFaqsInCategories(categories: string[]) {
  return entries.filter((entry) => categories.includes(entry.category));
}

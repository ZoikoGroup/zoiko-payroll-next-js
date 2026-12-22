import { evaluationData } from "./EvaluationEssentialsSection";
import { productFaqData } from "./ProductPlatformSection";
import { faqData } from "./PlansAndBuyingSection";
import { migrationFaqData } from "./ImplementationMigrationSection";
import { globalPayrollFaqData } from "./GlobalPayrollJurisdictionsSection";
import { securityFaqData } from "./SecurityPrivacyTrustSection";
import { integrationsFaqData } from "./IntegrationsReportingSection";
import { supportFaqData } from "./SupportStatusChangesSection";

type SourceItem = {
  question: string;
  answer?: string;
  linkText?: string;
  linkHref?: string;
};

export type FaqResult = {
  question: string;
  answer?: string;
  category: string;
  linkText?: string;
  linkHref?: string;
};

const sections: { category: string; items: SourceItem[] }[] = [
  { category: "Plans & buying", items: faqData },
  { category: "Implementation & migration", items: migrationFaqData },
  { category: "Global payroll & jurisdictions", items: globalPayrollFaqData },
  { category: "Security, privacy & trust", items: securityFaqData },
  { category: "Integrations & reporting", items: integrationsFaqData },
  { category: "Support, status & changes", items: supportFaqData },
  { category: "Product & platform", items: productFaqData },
  { category: "Evaluation essentials", items: evaluationData },
];

/** One entry per question. Evaluation essentials repeats questions from other sections, so it goes last. */
const entries: FaqResult[] = [];
for (const { category, items } of sections) {
  // Questions without their own link point to the source that owns the section.
  const source = items.find((item) => item.linkHref);
  for (const item of items) {
    if (entries.some((entry) => entry.question === item.question)) continue;
    entries.push({
      question: item.question,
      answer: item.answer,
      category,
      linkText: item.linkText ?? source?.linkText,
      linkHref: item.linkHref ?? source?.linkHref,
    });
  }
}

/** Every word must appear in the question, answer or category; question matches come first. */
export function searchFaq(query: string): FaqResult[] {
  const words = (query.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []).map((word) =>
    word.length > 3 ? word.replace(/s$/, "") : word,
  );
  if (words.length === 0) return [];

  const matches = (text: string) => words.every((word) => text.toLowerCase().includes(word));

  return entries
    .filter((entry) => matches(`${entry.question} ${entry.answer ?? ""} ${entry.category}`))
    .sort((a, b) => Number(matches(b.question)) - Number(matches(a.question)));
}

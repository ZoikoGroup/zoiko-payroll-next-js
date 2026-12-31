import type { Metadata } from "next";
import { CardGrid, CtaBanner, DataTable, FaqList, Note, PageHero, Section } from "@/components/page-sections";

export const metadata: Metadata = {
  title: "Multi-Currency Payroll Data | Zoiko Payroll",
  description:
    "Keep local payroll currency separate from reporting currency, with the exchange-rate source, date and method shown on every converted total.",
};

export default function MultiCurrencyPage() {
  return (
    <>
      <PageHero
        eyebrow="Multi-currency payroll data"
        title="Know what every payroll total is based on"
        description="Keep local payroll values in local currency. When you need a group total, see the reporting currency, rate source, rate date and method behind it."
        primary={{ label: "Book a demo", href: "/book-a-demo" }}
        secondary={{ label: "Check country coverage", href: "/global-payroll/jurisdiction-coverage" }}
        points={["Local values preserved", "Visible rate basis", "No unexplained totals"]}
        image={{ src: "/images/payroll-operation/bg9.png", alt: "Finance and payroll colleagues reviewing figures around a table" }}
      />
      <Section eyebrow="Currency roles" title="One payroll can involve several currencies" description="Naming each one keeps payroll, treasury and finance from comparing different figures.">
        <DataTable
          caption="Currencies used in payroll and what each one is for"
          columns={["Currency", "What it means", "Main question"]}
          rows={[
            ["Obligation", "The currency in which pay is owed", "What does the employer owe?"],
            ["Funding", "The currency used to fund the payroll", "What do we need to set aside?"],
            ["Payout", "The currency the worker receives", "What will arrive in the account?"],
            ["Reporting", "The currency used for consolidated reports", "What did payroll cost the group?"],
          ]}
        />
      </Section>
      <Section muted eyebrow="Rate basis" title="No converted total without its basis" description="A converted figure is only useful when someone else can trace it.">
        <CardGrid
          cards={[
            { title: "Rate source", description: "Shows where the exchange rate came from." },
            { title: "Rate date and time", description: "Shows when the rate applied, so reports from different days can be explained." },
            { title: "Conversion method", description: "Shows how local values became the reporting total." },
            { title: "Local value", description: "Stays available next to the converted amount." },
            { title: "Missing rates", description: "Are flagged. A combined total is held back rather than guessed." },
            { title: "Reconciliation", description: "Compares payroll output with finance records, with differences left visible." },
          ]}
        />
      </Section>
      <Section eyebrow="Example" title="Local totals first, group total second">
        <DataTable
          caption="Illustrative payroll totals by entity"
          columns={["Entity", "Local total", "Rate basis", "Group report"]}
          rows={[
            ["United States", "USD 120,000", "Reporting currency", "Included"],
            ["Germany", "EUR 80,000", "Source, date and method recorded", "Included after conversion"],
            ["Singapore", "SGD 60,000", "Rate not yet available", "Held back and flagged"],
          ]}
        />
        <Note>Illustrative figures only. They do not represent a customer or a current exchange rate.</Note>
      </Section>
      <Section muted eyebrow="FAQ" title="Multi-currency questions">
        <FaqList
          items={[
            { question: "Is a reporting currency the same as a payout currency?", answer: "No. The payout currency is what a worker receives. The reporting currency is used to compare or combine totals across entities." },
            { question: "Can every currency be used for payouts?", answer: "No. Payout options depend on the country, payment provider and route. Unsupported routes are blocked, so confirm availability while planning." },
            { question: "Why might a group total be missing?", answer: "If one entity has no valid rate basis, a combined figure would be misleading. The local values remain available while the gap is resolved." },
          ]}
        />
      </Section>
      <CtaBanner
        title="Bring your entities and currencies"
        description="We'll show how local payroll values move into group reporting."
        primary={{ label: "Book a demo", href: "/book-a-demo" }}
        secondary={{ label: "Explore global reporting", href: "/global-payroll/reporting" }}
      />
    </>
  );
}

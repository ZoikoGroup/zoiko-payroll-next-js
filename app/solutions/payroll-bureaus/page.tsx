import type { Metadata } from "next";
import { CardGrid, CtaBanner, FaqList, Note, PageHero, Section, StepList } from "@/components/page-sections";

export const metadata: Metadata = {
  title: "Payroll for Payroll Bureaus | Zoiko Payroll",
  description:
    "Run payroll for multiple client organizations with separate entities, calendars, approvals and records, and a consistent process for your team.",
};

export default function PayrollBureausPage() {
  return (
    <>
      <PageHero
        eyebrow="Payroll bureaus"
        title="Run client payrolls through one consistent process"
        description="Give your team a repeatable way to prepare, check and close payroll for each client, while keeping client entities, approvals and records distinct."
        primary={{ label: "Talk to sales", href: "/pricing/enterprise" }}
        secondary={{ label: "Book a demo", href: "/book-a-demo" }}
        points={["Entity-level scope", "Client sign-off", "Records for every run"]}
        image={{ src: "/images/security/data-protection.png", alt: "A payroll adviser leading a meeting with a client team" }}
      />
      <Section eyebrow="Bureau challenges" title="Where multi-client payroll gets hard">
        <CardGrid
          cards={[
            { title: "Overlapping cutoffs", description: "Several clients can share a pay date. Your team needs to see which runs are ready and which are blocked." },
            { title: "Late client inputs", description: "Missing hours or employee changes need an owner and a due date, not another email thread." },
            { title: "Unclear sign-off", description: "You need a record of who approved which version, especially when figures change late." },
            { title: "Different client rules", description: "Calendars, deductions and approval steps vary by client and by jurisdiction." },
            { title: "Client confidentiality", description: "Staff should see only the client data that their role requires." },
            { title: "Questions after pay day", description: "Answers come faster when results, changes and approvals stay with the run." },
          ]}
        />
      </Section>
      <Section muted eyebrow="How it fits" title="Keep clients distinct and the process familiar">
        <CardGrid
          cards={[
            { title: "Separate legal entities", description: "Keep each entity's calendars, configuration and payroll records in their own scope.", link: { label: "Multi-entity payroll", href: "/global-payroll/multi-entity-payroll" } },
            { title: "Controlled approvals", description: "Separate preparation from approval, and tie each sign-off to the version reviewed.", link: { label: "Payroll approvals", href: "/product/payroll-approvals" } },
            { title: "Role-based access", description: "Limit what people can see and do according to their role and scope.", link: { label: "Security and controls", href: "/product/security" } },
          ]}
        />
      </Section>
      <Section eyebrow="Onboarding" title="A repeatable path for each client">
        <StepList
          steps={[
            { title: "Agree the scope", description: "Confirm entities, jurisdictions, pay groups and who is responsible for each task." },
            { title: "Move the data", description: "Map and check employee and payroll history before it is used in a run." },
            { title: "Run in parallel", description: "Compare results with the client's current payroll, then go live once differences are explained." },
          ]}
        />
        <Note>
          Jurisdiction coverage, statutory filing and payment services vary by country and contract.
          Confirm availability for each client before you commit to a start date.
        </Note>
      </Section>
      <Section muted eyebrow="FAQ" title="Payroll bureau questions">
        <FaqList
          items={[
            { question: "Which plan suits a payroll bureau?", answer: "It depends on how many entities, jurisdictions and workers you support. Plans below Enterprise have set limits. Enterprise limits are agreed by contract, so most bureaus should start with a quote." },
            { question: "Can clients approve their own payroll?", answer: "Approvals are assigned by role. We can review your client sign-off process in a demo and confirm how it would be set up." },
            { question: "Does Zoiko Payroll handle filing and payments for our clients?", answer: "Managed payroll, wage payments and statutory filing are separate services. They depend on the jurisdiction and your contract." },
          ]}
        />
      </Section>
      <CtaBanner
        title="Tell us about your client portfolio"
        description="Share your client, entity and jurisdiction counts, and we'll help you work out the right scope."
        primary={{ label: "Request a quote", href: "/pricing/enterprise" }}
        secondary={{ label: "Check coverage", href: "/global-payroll/jurisdiction-coverage" }}
      />
    </>
  );
}

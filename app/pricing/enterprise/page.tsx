import type { Metadata } from "next";
import Link from "next/link";
import EmailForm from "@/components/ui/EmailForm";
import { CardGrid, FaqList, Field, PageHero, Section, StepList, submitClasses } from "@/components/page-sections";

export const metadata: Metadata = {
  title: "Enterprise Payroll Quote | Zoiko Payroll",
  description:
    "Request an enterprise payroll quote based on your workers, legal entities, jurisdictions, integrations and support needs.",
};

export default function EnterprisePricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Enterprise pricing"
        title="Get a quote built around your payroll"
        description="Enterprise pricing is based on your contracted volume and scope. Tell us about your workers, entities and jurisdictions to get started."
        primary={{ label: "Request a quote", href: "#quote-form" }}
        secondary={{ label: "Compare all plans", href: "/pricing/plans" }}
        points={["Contracted limits", "Dedicated implementation", "Contracted SLA"]}
      />
      <Section eyebrow="What's included" title="Everything in Business, plus enterprise controls">
        <CardGrid
          cards={[
            { title: "Contracted scale", description: "Workers, legal entities, jurisdictions and pay schedules are agreed in your contract." },
            { title: "Identity and administration", description: "SCIM provisioning and delegated administration, alongside the SAML SSO included in Business." },
            { title: "Access policies", description: "Access policies agreed for your organization." },
            { title: "Integrations", description: "Extended integration scopes for more complex system landscapes." },
            { title: "AI governance", description: "Enterprise controls for how AI features are used." },
            { title: "Implementation and support", description: "Dedicated implementation and a contracted service level." },
          ]}
        />
      </Section>
      <Section muted eyebrow="What affects your quote" title="The details that shape the price">
        <CardGrid
          cards={[
            { title: "Size and structure", description: "Number of workers, legal entities, pay groups and schedules." },
            { title: "Jurisdictions", description: "Where you run payroll and the service model available in each place.", link: { label: "Check coverage", href: "/global-payroll/jurisdiction-coverage" } },
            { title: "Implementation", description: "Data migration, integrations, parallel runs and training.", link: { label: "Implementation pricing", href: "/pricing/implementation" } },
          ]}
        />
      </Section>
      <Section id="quote-form" eyebrow="Request a quote" title="Tell us what you need" description="Estimates are fine. Please don't include employee records, bank details or tax data.">
        <EmailForm
          to="sales@zoikopayroll.com"
          subject="Enterprise payroll quote request"
          className="max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field id="name" label="Full name" required autoComplete="name" />
            <Field id="email" label="Work email" type="email" required autoComplete="email" />
            <Field id="company" label="Company" required autoComplete="organization" />
            <Field id="workers" label="Number of workers" required options={["Up to 250", "251 to 1,000", "1,001 to 5,000", "More than 5,000"]} />
            <Field id="entities" label="Number of legal entities" options={["1 to 3", "4 to 10", "More than 10"]} />
            <Field id="start" label="Target go-live" options={["Within 3 months", "3 to 6 months", "6 to 12 months", "Not decided"]} />
            <Field id="details" label="Countries, integrations and other needs" multiline />
          </div>
          <button type="submit" className={submitClasses}>
            Prepare email
          </button>
          <p className="mt-3 text-xs leading-5 text-slate-500">
            This opens a draft in your email app. See our{" "}
            <Link href="/legal/privacy-notice" className="font-semibold text-blue-600 hover:underline">
              Privacy Notice
            </Link>
            .
          </p>
        </EmailForm>
      </Section>
      <Section muted eyebrow="What happens next" title="From request to agreed scope">
        <StepList
          steps={[
            { title: "Confirm requirements", description: "We go through your structure, jurisdictions, integrations and timing." },
            { title: "Review the scope", description: "You see what is included, what is a separate service and which assumptions apply." },
            { title: "Receive a quote", description: "The quote sets out pricing and scope for your procurement and security teams to review." },
          ]}
        />
      </Section>
      <Section eyebrow="FAQ" title="Enterprise quote questions">
        <FaqList
          items={[
            { question: "Is there a published starting price for Enterprise?", answer: "No. Enterprise is priced on contracted volume and scope. Prices for Core, Professional and Business are on the pricing page." },
            { question: "Are filing and wage payments included?", answer: "Managed payroll, wage payments, statutory filing and some implementation services are scoped separately. Availability depends on the jurisdiction and contract." },
            { question: "Can our security team review Zoiko Payroll first?", answer: "Yes. The security review page explains what is available and how to request it." },
          ]}
        />
        <Link href="/pricing/security-review" className="mt-6 inline-block text-sm font-semibold text-blue-600 hover:underline">
          Go to security review <span aria-hidden="true">→</span>
        </Link>
      </Section>
    </>
  );
}

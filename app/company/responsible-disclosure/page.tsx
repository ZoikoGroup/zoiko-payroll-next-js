import type { Metadata } from "next";
import EmailForm from "@/components/ui/EmailForm";
import { CardGrid, FaqList, Field, Note, PageHero, Section, submitClasses } from "@/components/page-sections";

export const metadata: Metadata = {
  title: "Responsible Disclosure | Zoiko Payroll",
  description:
    "How to report a suspected security vulnerability in Zoiko Payroll, what to include and how to protect payroll data.",
};

/** TODO: replace with the dedicated security inbox once one is confirmed. */
const DISCLOSURE_INBOX = "hello@zoikopayroll.com";

export default function ResponsibleDisclosurePage() {
  return (
    <>
      <PageHero
        eyebrow="Responsible disclosure"
        title="Report a security vulnerability"
        description="If you think you've found a security weakness in Zoiko Payroll, please tell us privately so that it can be investigated."
        primary={{ label: "Start a report", href: "#report" }}
        secondary={{ label: "Visit the Trust Center", href: "/company/trust-center" }}
      />
      <Section eyebrow="Before you report" title="Protect people and their payroll data">
        <CardGrid
          cards={[
            { title: "Stop if you see personal data", description: "Don't view, copy, change or share more than you have already seen. Tell us that data may be exposed." },
            { title: "Avoid disruption", description: "Don't run tests that could slow the service, change records or affect a pay run." },
            { title: "Stay within your access", description: "Don't use another person's account, social engineering or physical access." },
            { title: "Keep it private", description: "Please don't publish details while the issue is being investigated." },
            { title: "Leave third parties alone", description: "Systems run by our customers, partners and suppliers have their own rules." },
            { title: "Follow the law and our policy", description: "This page does not authorize security testing.", link: { label: "Acceptable Use Policy", href: "/legal/acceptable-use-policy" } },
          ]}
        />
      </Section>
      <Section muted eyebrow="Your report" title="What helps us investigate">
        <CardGrid
          cards={[
            { title: "Where", description: "The page, feature or API area affected." },
            { title: "What", description: "The type of weakness and what someone could do with it." },
            { title: "How", description: "Steps to reproduce it. Have these ready, but don't put them in your first email." },
          ]}
        />
      </Section>
      <Section id="report" eyebrow="Start a report" title="Tell us how to reach you" description="Give a short, non-sensitive summary. We'll use your contact details to arrange how to receive the technical details.">
        <EmailForm
          to={DISCLOSURE_INBOX}
          subject="Security vulnerability report"
          className="max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field id="reporter" label="Name or alias" autoComplete="name" />
            <Field id="reporter-email" label="Contact email" type="email" required autoComplete="email" />
            <Field id="area" label="Affected area" required options={["Website", "Payroll application", "API or webhooks", "Sign-in or account access", "Not sure"]} />
            <Field id="data" label="Could personal or payroll data be exposed?" required options={["Yes", "No", "Not sure"]} />
            <Field id="summary" label="Short summary" required multiline />
          </div>
          <button type="submit" className={submitClasses}>
            Prepare email
          </button>
        </EmailForm>
        <Note>
          Do not include passwords, access tokens, employee records, bank details or working exploit
          code in this email.
        </Note>
      </Section>
      <Section muted eyebrow="FAQ" title="Disclosure questions">
        <FaqList
          items={[
            { question: "Do you pay for vulnerability reports?", answer: "This page does not offer a reward or bug bounty." },
            { question: "I have a problem with my account. Should I report it here?", answer: "Use the Help Center for account or product problems. Use this page only for a suspected security weakness." },
            { question: "Where can I check for an outage?", answer: "See the System Status page for current service information." },
          ]}
        />
      </Section>
    </>
  );
}

import type { Metadata } from "next";
import { CardGrid, CtaBanner, FaqList, PageHero, Section, StepList } from "@/components/page-sections";

export const metadata: Metadata = {
  title: "Our Technology | Zoiko Payroll",
  description:
    "How Zoiko Payroll is designed: versioned payroll runs, separated duties, tenant isolation, documented APIs and traceable records.",
};

export default function OurTechnologyPage() {
  return (
    <>
      <PageHero
        eyebrow="Our technology"
        title="Payroll technology you can trace"
        description="Zoiko Payroll is a cloud-based platform designed so that you can see what went into a pay run, what changed and who approved it."
        primary={{ label: "Book a demo", href: "/book-a-demo" }}
        secondary={{ label: "Read the API documentation", href: "/integrations/api-documentation" }}
        points={["Versioned runs", "Tenant isolation", "Documented APIs"]}
        image={{ src: "/images/integrations/implementation-team.png", alt: "Engineers working together on laptops" }}
      />
      <Section eyebrow="Design principles" title="What guides how we build">
        <CardGrid
          cards={[
            { title: "Versions, not overwrites", description: "Results and approvals refer to a specific run version, so a late change can't pass unnoticed." },
            { title: "Context stays attached", description: "Entity, jurisdiction, period and currency stay with the figures they describe." },
            { title: "People make the decisions", description: "The system checks readiness and routes work. Authorized people review and approve." },
            { title: "Stop rather than guess", description: "Missing or unsupported information is flagged instead of being filled with an assumption." },
            { title: "Safe retries", description: "Supported API operations use idempotency keys to help prevent duplicate changes." },
            { title: "Clear system boundaries", description: "HR, time and finance systems remain the source for their own data." },
          ]}
        />
      </Section>
      <Section muted eyebrow="How data moves" title="From source systems to payroll records">
        <StepList
          steps={[
            { title: "Connect", description: "Bring in approved data from HR, time and other source systems." },
            { title: "Calculate and check", description: "Validate inputs, calculate pay in its local context and raise exceptions." },
            { title: "Approve and share", description: "Record the approval, then send approved outputs to finance and other connected systems." },
          ]}
        />
      </Section>
      <Section eyebrow="Explore further" title="Look at the details">
        <CardGrid
          cards={[
            { title: "Security", description: "Access control, separation of duties and data protection.", link: { label: "Security and controls", href: "/product/security" } },
            { title: "Integrations", description: "Connections for HR, time, finance, identity and payment systems.", link: { label: "View integrations", href: "/integrations" } },
            { title: "Webhooks", description: "Event notifications for connected applications.", link: { label: "Webhook documentation", href: "/integrations/webhooks" } },
            { title: "Data residency", description: "How data location is scoped by service and contract.", link: { label: "Data residency", href: "/trust-security/data-residency" } },
            { title: "Business continuity", description: "How we approach resilience and recovery.", link: { label: "Business continuity", href: "/trust-security/business-continuity" } },
            { title: "Service status", description: "Current information about platform availability.", link: { label: "System status", href: "/resources/system-status" } },
          ]}
        />
      </Section>
      <Section muted eyebrow="FAQ" title="Technology questions">
        <FaqList
          items={[
            { question: "Is customer data kept separate?", answer: "Yes. Zoiko Payroll is a multi-tenant service with logical tenant isolation on every plan." },
            { question: "Which plans include API access?", answer: "Professional includes limited API access. Business includes the full standard API and webhooks, and Enterprise adds extended integration scopes." },
            { question: "Can we use single sign-on?", answer: "Yes. SAML SSO is available from the Business plan. SCIM provisioning is available on Enterprise." },
          ]}
        />
      </Section>
      <CtaBanner
        title="Bring your technical questions"
        description="Walk through architecture, integrations and access controls with our team."
        primary={{ label: "Book a demo", href: "/book-a-demo" }}
        secondary={{ label: "Visit the Trust Center", href: "/company/trust-center" }}
      />
    </>
  );
}

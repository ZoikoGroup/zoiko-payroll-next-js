import type { Metadata } from "next";
import { CardGrid, CtaBanner, DataTable, FaqList, PageHero, Section, StepList } from "@/components/page-sections";

export const metadata: Metadata = {
  title: "Payroll Workflows | Zoiko Payroll",
  description:
    "Move every pay run through one ordered workflow: prepare, validate, review, approve, complete and report, with a clear owner at each stage.",
};

export default function PayrollWorkflowsPage() {
  return (
    <>
      <PageHero
        eyebrow="Payroll workflows"
        title="Every pay run, in order"
        description="Take payroll from inputs to records through one controlled workflow. Each stage has an owner, a clear exit condition and a recorded result."
        primary={{ label: "Book a demo", href: "/book-a-demo" }}
        secondary={{ label: "See how it works", href: "/product/how-it-works" }}
        points={["Named owners", "Recorded approvals", "Visible exceptions"]}
        image={{ src: "/images/payroll-teams/friction.png", alt: "A laptop showing payroll friction points matched to controls" }}
      />
      <Section
        eyebrow="The workflow"
        title="Six stages from inputs to records"
        description="A run moves forward when the current stage is ready, so problems surface early instead of on pay day."
      >
        <StepList
          steps={[
            { title: "Prepare", description: "Gather employee, time and deduction inputs for the pay group and period." },
            { title: "Validate", description: "Check inputs for missing, stale or conflicting data before anyone reviews results." },
            { title: "Review", description: "Compare calculated results with the prior period and look into variances." },
            { title: "Approve", description: "An authorized approver signs off on the exact version that was reviewed." },
            { title: "Complete", description: "Confirm every required approval and completion condition, then finalize the run." },
            { title: "Report", description: "Produce payroll records, reports and finance outputs tied to the finalized version." },
          ]}
        />
      </Section>
      <Section muted eyebrow="Roles" title="Who does what at each stage" description="Preparing, reviewing and approving stay separate, so no one signs off on their own work.">
        <DataTable
          caption="Responsibilities by workflow role"
          columns={["Role", "Responsible for", "Cannot do"]}
          rows={[
            ["Processor", "Prepares inputs, runs validation and resolves exceptions", "Approve the run"],
            ["Reviewer", "Checks results and variances on the current version", "Authorize the run"],
            ["Approver", "Approves the reviewed version or returns it with a reason", "Approve a version that has since changed"],
            ["Viewer / Auditor", "Reads records and audit evidence", "Change or approve payroll"],
          ]}
        />
      </Section>
      <Section eyebrow="When things change" title="Built for the runs that don't go to plan">
        <CardGrid
          cards={[
            { title: "Exceptions", description: "Each open issue carries an owner, a due date and supporting evidence until it is resolved.", link: { label: "Inputs and validation", href: "/payroll-operations/inputs-validation" } },
            { title: "Late changes", description: "A material change after approval sends the run back for reapproval. The earlier decision stays in the history.", link: { label: "Payroll approvals", href: "/product/payroll-approvals" } },
            { title: "Close and audit", description: "Completion is a checked state, not an assumption, and the evidence stays with the run.", link: { label: "Close and audit", href: "/payroll-operations/close-and-audit" } },
          ]}
        />
      </Section>
      <Section muted eyebrow="FAQ" title="Payroll workflow questions">
        <FaqList
          items={[
            { question: "Can approval steps differ between pay groups?", answer: "Approval needs vary by organization and plan. Multi-step approvals start on Professional, and conditional approvals start on Business." },
            { question: "What happens if an input changes after approval?", answer: "A material change invalidates the earlier approval. The run goes back for reapproval, and the previous decision is kept in the history." },
            { question: "Can we test a workflow before going live?", answer: "Yes. Parallel runs let you compare results with your current payroll before cutover. The number of parallel-run workspaces depends on your plan." },
          ]}
        />
      </Section>
      <CtaBanner
        title="See your pay run as a workflow"
        description="We'll walk through each stage using your pay groups, roles and approval steps."
        primary={{ label: "Book a demo", href: "/book-a-demo" }}
        secondary={{ label: "Compare plans", href: "/pricing/plans" }}
      />
    </>
  );
}

import type { Metadata } from "next";
import {
  HeroSection,
  FrictionSection,
  HandoffsSection,
  ControlCenterSection,
  InputReadinessSection,
  ExceptionSection,
  ReviewApprovalSection,
  CompletionSection,
  IntegrationHealthSection,
  RoleArchitectureSection,
  ImplementationSection,
  FindSolutionSection,
  FaqSection,
  CtaSection,
} from "@/components/payroll-teams";

export const metadata: Metadata = {
  title: "Payroll for Payroll Teams | Zoiko Payroll",
  description:
    "Bring preparation, validation, exceptions, reviews, approvals, completion and records into one controlled payroll operating workflow.",
};

export default function PayrollTeamsPage() {
  return (
    <>
      <HeroSection />
      <FrictionSection />
      <HandoffsSection />
      <ControlCenterSection />
      <InputReadinessSection />
      <ExceptionSection />
      <ReviewApprovalSection />
      <CompletionSection />
      <IntegrationHealthSection />
      <RoleArchitectureSection />
      <ImplementationSection />
      <FindSolutionSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}

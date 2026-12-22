import type { Metadata } from "next";
import {
  HeroSection,
  ConditionsSection,
  ControlCenterSection,
  GovernanceSection,
  ApprovalsSection,
  ReportingSection,
  CadenceSection,
  FindSolutionSection,
  ImplementationSection,
  FaqSection,
  CtaSection,
} from "@/components/international-groups";

export const metadata: Metadata = {
  title: "International Group Payroll | Zoiko Payroll",
  description:
    "Bring legal entities, payroll groups, local providers, approvals and reporting into one governed operating view — while preserving market-specific responsibility.",
};

export default function InternationalGroupsPage() {
  return (
    <>
      <HeroSection />
      <ConditionsSection />
      <ControlCenterSection />
      <ImplementationSection />
      <ApprovalsSection />
      <ReportingSection />
      <GovernanceSection />
      <CadenceSection />
      <FindSolutionSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}
